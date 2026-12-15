$(function () {

  var produtos = [
    {
      nome: "Banho e Tosa",
      descricao: "Banho completo, secagem e tosa higiênica ou na máquina",
      preco: 59.99,
      imagem: "assets/SandrinhosLogo.png"
    },
    {
      nome: "Consulta Veterinária",
      descricao: "Avaliação geral de saúde com veterinário de confiança",
      preco: 89.99,
      imagem: "assets/SandrinhosLogo.png"
    },
    {
      nome: "Vacinação",
      descricao: "Vacinas V8/V10 e antirrábica com carteirinha atualizada",
      preco: 74.99,
      imagem: "assets/SandrinhosLogo.png"
    },
    {
      nome: "Hotel Pet",
      descricao: "Hospedagem com cuidado e carinho enquanto você viaja (valor por diária)",
      preco: 79.99,
      imagem: "assets/SandrinhosLogo.png"
    }
  ];

  function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }

  var $vitrine = $("#servicosLoc");

  $.each(produtos, function (i, p) {
    var $card = $("<article>", { "class": "card" });

    $card.append(
      $("<canvas>", {
        "data-src": p.imagem,
        "data-alt": p.nome,
        "aria-label": p.nome,
        role: "img"
      }).attr({ width: 320, height: 240 }),
      $("<h2>").text(p.nome),
      $("<p>").text(p.descricao),
      $("<div>", { "class": "preco" }).text(formatarPreco(p.preco)),
      $("<p>", { "class": "agendamento" }).text("Envie um e-mail e agende seu horário!")
    );

    $vitrine.append($card);
  });

  function desenharImagem(canvas) {
    var $canvas = $(canvas);
    var ctx = canvas.getContext("2d");
    var img = new Image();

    img.onload = function () {
      var padding = 12;
      var areaW = canvas.width - padding * 2;
      var areaH = canvas.height - padding * 2;
      var escala = Math.min(areaW / img.width, areaH / img.height);
      var w = img.width * escala;
      var h = img.height * escala;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
    };

    img.onerror = function () {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#999";
      ctx.font = "18px Arial";
      ctx.textAlign = "center";
      ctx.fillText("Imagem não encontrada", canvas.width / 2, canvas.height / 2);
    };

    img.src = $canvas.data("src");
  }

  $("canvas[data-src]").each(function () {
    desenharImagem(this);
  });


});