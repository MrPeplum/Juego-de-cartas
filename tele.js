// Conexión móvil -> tele.
// El móvil publica el estado del juego en un canal (sala) de un servidor MQTT
// público y gratuito; la tele escucha ese canal y lo dibuja en grande.
// Escrito en JavaScript sencillo para que funcione en navegadores de tele antiguos.
var Tele = (function () {
  var SERVIDORES = [
    { host: "broker.hivemq.com", port: 8884, path: "/mqtt", ssl: true },
    { host: "broker.emqx.io", port: 8084, path: "/mqtt", ssl: true }
  ];
  // Para pruebas: ?broker=ws://localhost:8888/
  var m = /[?&]broker=([^&]+)/.exec(location.search);
  if (m) {
    var u = decodeURIComponent(m[1]).match(/^(wss?):\/\/([^:\/]+):(\d+)(\/.*)?$/);
    if (u) SERVIDORES = [{ host: u[2], port: +u[3], path: u[4] || "/", ssl: u[1] === "wss" }];
  }
  var LETRAS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

  function nuevoCodigo() {
    var c = "";
    for (var i = 0; i < 5; i++) c += LETRAS.charAt(Math.floor(Math.random() * LETRAS.length));
    return c;
  }
  function limpiarCodigo(c) {
    return String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 5);
  }

  // sala: código; alRecibir(obj) o null; alEstado("conectando"|"conectado"|"desconectado")
  function conectar(sala, alRecibir, alEstado) {
    var tema = "historias-inventadas/v1/" + sala;
    var intento = 0, cliente = null, cerrado = false, pendiente = null;
    alEstado = alEstado || function () {};

    function enviar(obj) {
      pendiente = obj;
      if (!cliente || !cliente.isConnected()) return;
      try {
        var msg = new Paho.MQTT.Message(JSON.stringify(obj));
        msg.destinationName = tema;
        msg.retained = true; // la tele recibe el último estado nada más conectarse
        msg.qos = 0;
        cliente.send(msg);
        pendiente = null;
      } catch (e) {}
    }

    function probar() {
      if (cerrado) return;
      var s = SERVIDORES[intento % SERVIDORES.length];
      alEstado("conectando");
      cliente = new Paho.MQTT.Client(s.host, s.port, s.path, "hi" + Math.random().toString(36).slice(2, 12));
      cliente.onMessageArrived = function (msg) {
        if (!alRecibir) return;
        try { alRecibir(JSON.parse(msg.payloadString)); } catch (e) {}
      };
      cliente.onConnectionLost = function () {
        if (cerrado) return;
        alEstado("desconectado");
        setTimeout(probar, 2000);
      };
      cliente.connect({
        useSSL: s.ssl,
        timeout: 6,
        keepAliveInterval: 30,
        cleanSession: true,
        onSuccess: function () {
          alEstado("conectado");
          if (alRecibir) cliente.subscribe(tema);
          if (pendiente) enviar(pendiente);
        },
        onFailure: function () {
          if (cerrado) return;
          intento++;
          alEstado("desconectado");
          setTimeout(probar, 1500);
        }
      });
    }

    probar();
    return {
      enviar: enviar,
      cerrar: function () {
        cerrado = true;
        try { if (cliente && cliente.isConnected()) cliente.disconnect(); } catch (e) {}
      }
    };
  }

  return { conectar: conectar, nuevoCodigo: nuevoCodigo, limpiarCodigo: limpiarCodigo };
})();
