// Conexión móvil <-> tele.
// El móvil publica el estado del juego en un canal (sala) de servidores MQTT
// públicos y gratuitos; la tele escucha ese canal y lo dibuja en grande, y
// contesta en otro canal («/tv») para que el móvil sepa que la tele está ahí.
// Se conecta a la vez a todos los servidores, para que móvil y tele siempre
// coincidan aunque uno de ellos falle.
// Escrito en JavaScript sencillo para que funcione en navegadores de tele antiguos.
var Tele = (function () {
  var SERVIDORES = [
    { host: "broker.hivemq.com", port: 8884, path: "/mqtt", ssl: true },
    { host: "broker.emqx.io", port: 8084, path: "/mqtt", ssl: true }
  ];
  // Para pruebas: ?broker=ws://localhost:8888/
  var re = /[?&]broker=([^&]+)/g, m, propios = [];
  while ((m = re.exec(location.search))) {
    var u = decodeURIComponent(m[1]).match(/^(wss?):\/\/([^:\/]+):(\d+)(\/.*)?$/);
    if (u) propios.push({ host: u[2], port: +u[3], path: u[4] || "/", ssl: u[1] === "wss" });
  }
  if (propios.length) SERVIDORES = propios;
  var LETRAS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

  function nuevoCodigo() {
    var c = "";
    for (var i = 0; i < 5; i++) c += LETRAS.charAt(Math.floor(Math.random() * LETRAS.length));
    return c;
  }
  function limpiarCodigo(c) {
    return String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 5);
  }

  // sala: código
  // op.escucha: "" (la tele escucha el canal del móvil) o "/tv" (el móvil escucha a la tele)
  // op.alRecibir(obj, retenido), op.alEstado("conectando"|"conectado"|"desconectado")
  function conectar(sala, op) {
    var base = "historias-inventadas/v1/" + sala;
    var cerrado = false, clientes = [], pendientes = {};
    var alEstado = op.alEstado || function () {};

    function algunoConectado() {
      for (var i = 0; i < clientes.length; i++) if (clientes[i] && clientes[i].isConnected()) return true;
      return false;
    }
    function avisar() { alEstado(algunoConectado() ? "conectado" : "conectando"); }

    function mandar(cliente, sufijo, obj, retenido) {
      try {
        var msg = new Paho.MQTT.Message(JSON.stringify(obj));
        msg.destinationName = base + sufijo;
        msg.retained = !!retenido;
        msg.qos = 0;
        cliente.send(msg);
        return true;
      } catch (e) { return false; }
    }
    // retenido: el servidor lo guarda y se lo da a quien se conecte después
    function enviar(obj, sufijo, retenido) {
      sufijo = sufijo || "";
      if (retenido === undefined) retenido = sufijo === "";
      pendientes[sufijo] = { obj: obj, retenido: retenido };
      for (var i = 0; i < clientes.length; i++) {
        var c = clientes[i];
        if (c && c.isConnected()) mandar(c, sufijo, obj, retenido);
      }
    }

    function probar(i) {
      if (cerrado) return;
      var s = SERVIDORES[i];
      var cliente;
      try {
        cliente = new Paho.MQTT.Client(s.host, s.port, s.path, "hi" + Math.random().toString(36).slice(2, 12));
      } catch (e) { setTimeout(function () { probar(i); }, 3000); return; }
      clientes[i] = cliente;
      cliente.onMessageArrived = function (msg) {
        if (!op.alRecibir) return;
        var obj;
        try { obj = JSON.parse(msg.payloadString); } catch (e) { return; }
        op.alRecibir(obj, !!msg.retained);
      };
      cliente.onConnectionLost = function () {
        if (cerrado || clientes[i] !== cliente) return;
        avisar();
        setTimeout(function () { probar(i); }, 2000);
      };
      cliente.connect({
        useSSL: s.ssl,
        timeout: 8,
        keepAliveInterval: 20,
        cleanSession: true,
        onSuccess: function () {
          if (cerrado || clientes[i] !== cliente) { try { cliente.disconnect(); } catch (e) {} return; }
          if (op.alRecibir) cliente.subscribe(base + (op.escucha || ""));
          for (var k in pendientes) if (pendientes.hasOwnProperty(k)) mandar(cliente, k, pendientes[k].obj, pendientes[k].retenido);
          avisar();
        },
        onFailure: function () {
          if (cerrado || clientes[i] !== cliente) return;
          avisar();
          setTimeout(function () { probar(i); }, 3000);
        }
      });
    }

    alEstado("conectando");
    for (var i = 0; i < SERVIDORES.length; i++) probar(i);

    return {
      enviar: enviar,
      conectado: algunoConectado,
      // vuelve a conectar desde cero (p. ej. al volver al móvil tras bloquearlo)
      reconectar: function () {
        if (cerrado) return;
        for (var i = 0; i < SERVIDORES.length; i++) {
          var c = clientes[i];
          clientes[i] = null;
          try { if (c && c.isConnected()) c.disconnect(); } catch (e) {}
          probar(i);
        }
        avisar();
      },
      cerrar: function () {
        cerrado = true;
        for (var i = 0; i < clientes.length; i++) {
          try { if (clientes[i] && clientes[i].isConnected()) clientes[i].disconnect(); } catch (e) {}
        }
      }
    };
  }

  return { conectar: conectar, nuevoCodigo: nuevoCodigo, limpiarCodigo: limpiarCodigo };
})();
