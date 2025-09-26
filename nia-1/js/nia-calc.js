function getPDF(t, e) {
    $(".container").hide(), window.scrollTo(0, 0);
    var a = $(".canvas_div_pdf").width(),
        o = $(".canvas_div_pdf").height(),
        n = a + 0,
        i = o + 0,
        s = a,
        c = o,
        d = (Math.ceil(o / i), new jsPDF("p", "pt", [n, i]));
    html2canvas($("#proposal-page-0")[0], { allowTaint: !0, scale: 4 }).then(function (t) {
        t.getContext("2d");
        var e = t.toDataURL("image/jpeg", 1);
        d.setPage(1),
            d.addImage(e, "JPG", 0, 0, s, c),
            html2canvas($("#proposal-page-1")[0], { allowTaint: !0, scale: 4 }).then(function (t) {
                t.getContext("2d");
                var e = t.toDataURL("image/jpeg", 1);
                d.addPage(),
                    d.setPage(2),
                    d.addImage(e, "JPG", 0, 0, s, c),
                    html2canvas($("#proposal-page-2")[0], { allowTaint: !0, scale: 4 }).then(function (t) {
                        t.getContext("2d");
                        var e = t.toDataURL("image/jpeg", 1);
                        d.addPage(),
                            d.setPage(3),
                            d.addImage(e, "JPG", 0, 0, s, c),
                            html2canvas($("#proposal-page-3")[0], { allowTaint: !0, scale: 4 }).then(function (t) {
                                t.getContext("2d");
                                var e = t.toDataURL("image/jpeg", 1);
                                d.addPage(),
                                    d.setPage(4),
                                    d.addImage(e, "JPG", 0, 0, s, c),
                                    html2canvas($("#proposal-page-4")[0], { allowTaint: !0, scale: 4 }).then(function (t) {
                                        t.getContext("2d");
                                        var e = t.toDataURL("image/jpeg", 1);
                                        d.addPage(), d.setPage(5), d.addImage(e, "JPG", 0, 0, s, c), console.log(), d.save("SAS_Proposal_" + $('input[name="name"]').val() + ".pdf"), $(".container").show(), location.reload();
                                    });
                            });
                    });
            });
    });
}
function resetForm() {
    window.location = window.location.href.split("?")[0];
}
function copylink() {
    var t = document.createElement("input"),
        e = window.location.href;
    document.body.appendChild(t), (t.value = e), t.select(), document.execCommand("copy"), document.body.removeChild(t), alert("A link to the current form has been saved to you clipboard");
}
function getPDFcondensed(t, e) {
    console.log("condense"), $(".container").hide(), window.scrollTo(0, 0);
    var a = $(".canvas_div_pdf").width(),
        o = $(".canvas_div_pdf").height(),
        n = a + 0,
        i = o + 0,
        s = a,
        c = o,
        d = (Math.ceil(o / i), new jsPDF("p", "pt", [n, i]));
    html2canvas($("#proposal-page-0")[0], { allowTaint: !0, scale: 4 }).then(function (t) {
        t.getContext("2d");
        var e = t.toDataURL("image/jpeg", 1);
        d.setPage(1),
            d.addImage(e, "JPG", 0, 0, s, c),
            html2canvas($("#proposal-page-cond")[0], { allowTaint: !0, scale: 4 }).then(function (t) {
                t.getContext("2d");
                var e = t.toDataURL("image/jpeg", 1);
                d.addPage(), d.setPage(2), d.addImage(e, "JPG", 0, 0, s, c), d.save("SAS_Proposal_" + $('input[name="name"]').val() + ".pdf"), $(".container").show(), location.reload();
            });
    });
}
function resetForm() {
    window.location = window.location.href.split("?")[0];
}
function copylink() {
    var t = document.createElement("input"),
        e = window.location.href;
    document.body.appendChild(t), (t.value = e), t.select(), document.execCommand("copy"), document.body.removeChild(t), alert("A link to the current form has been saved to you clipboard");
}
$(document).ready(function () {
    var n,
        i = {},
        s = {},
        c = {},
        d = {},
        a = {},
        r = {},
        o = {},
        l = {},
        h = {},
        u = {},
        f = ["toilet", "shower", "faucet-kitchen", "faucet-bathroom"],
        m = ["anglestop", "flangerepair", "baseplate"],
        g = ["toiletseat", "supplyline"];
    function w() {
        v(),
            (function () {
                h = {
                    totalMoneySavings: 0,
                    totalGallonsSaved: 0,
                    totalMoneySavingsWater: 0,
                    totalCurrentHeatUsage: 0,
                    totalFutureHeatUsage: 0,
                    totalHeatSavings: 0,
                    totalGasSavings: 0,
                    totalElectricSavings: 0,
                    totalMoneySavingsGas: 0,
                    totalMoneySavingsElectric: 0,
                };
                for (var t = 0; t < f.length; t++) {
                    var e = f[t];
                    (a[e] = y(e)),
                        (h.totalGallonsSaved += a[e].gallonsSaved),
                        (r[e] = k(e)),
                        (h.totalCurrentHeatUsage += r[e].currentHeatUsage),
                        (h.totalFutureHeatUsage += r[e].futureHeatUsage),
                        (h.totalHeatSavings += r[e].heatSavings),
                        (o[e] = b(e)),
                        (h.totalGasSavings += o[e].gasSavings),
                        (h.totalElectricSavings += o[e].electricSavings),
                        (l[e] = x(e)),
                        (h.totalMoneySavingsGas += l[e].moneySavingsGas),
                        (h.totalMoneySavingsElectric += l[e].moneySavingsElectric),
                        (h.totalMoneySavingsWater += a[e].moneySaved);
                }
                "Gas" == M("heat-units") ? (h.totalMoneySavings = h.totalMoneySavingsWater + h.totalMoneySavingsGas) : (h.totalMoneySavings = h.totalMoneySavingsWater + h.totalMoneySavingsElectric);
            })(),
            (function () {
                $.param(u);
                var t = decodeURIComponent($.param(u));
                if (history.pushState) {
                    var e = window.location.protocol + "//" + window.location.host + window.location.pathname + "?" + t;
                    window.history.pushState({ path: e }, "", e);
                }
            })(),
            (function () {
                (h.subtotal = 0),
                    (h.totalCost = 0),
                    (h.roi = 0),
                    I("gallons-saved", h.totalGallonsSaved),
                    I("pdf-1-total-water-saved", h.totalGallonsSaved),
                    I("pdf-2-total-water-saved", h.totalGallonsSaved),
                    I("pdf-3-total-water-saved", h.totalGallonsSaved),
                    I("pdf-4-total-water-saved", h.totalGallonsSaved),
                    I("pdf-cond-total-water-saved", h.totalGallonsSaved),
                    "Gas" == M("heat-units")
                        ? (E("energy-saved", U(h.totalGasSavings.toFixed(2)) + " therms"),
                          E("pdf-1-total-energy-saved", U(h.totalGasSavings.toFixed(2)) + " therms"),
                          E("pdf-2-total-energy-saved", U(h.totalGasSavings.toFixed(2)) + " therms"),
                          E("pdf-3-total-energy-saved", U(h.totalGasSavings.toFixed(2)) + " therms"),
                          E("pdf-4-total-energy-saved", U(h.totalGasSavings.toFixed(2)) + " therms"))
                        : (E("energy-saved", U(h.totalElectricSavings.toFixed(2)) + " kWh"),
                          E("pdf-1-total-energy-saved", U(h.totalElectricSavings.toFixed(2)) + " kWh"),
                          E("pdf-2-total-energy-saved", U(h.totalElectricSavings.toFixed(2)) + " kWh"),
                          E("pdf-3-total-energy-saved", U(h.totalElectricSavings.toFixed(2)) + " kWh"),
                          E("pdf-4-total-energy-saved", U(h.totalElectricSavings.toFixed(2)) + " kWh"));
                I("money-saved", h.totalMoneySavings),
                    E("pdf-1-total-money-saved", "$ " + U(h.totalMoneySavings.toFixed(2))),
                    E("pdf-2-total-money-saved", "$ " + U(h.totalMoneySavings.toFixed(2))),
                    E("pdf-3-total-money-saved", "$ " + U(h.totalMoneySavings.toFixed(2))),
                    E("pdf-4-total-money-saved", "$ " + U(h.totalMoneySavings.toFixed(2))),
                    E("pdf-cond-total-money-saved", "$ " + U(h.totalMoneySavings.toFixed(2)));
                for (var t = 0; t < f.length; t++) {
                    var e = f[t];
                    $("#no-" + e).prop("checked")
                        ? (E("summary-" + e + "-select", "none"), E("summary-" + e + "-quantity", 0), I("summary-" + e + "-cost", 0), I("summary-" + e + "-total", 0))
                        : (E("summary-" + e + "-select", u[e].name),
                          E("summary-" + e + "-quantity", u["num-" + e]),
                          I("summary-" + e + "-cost", u[e + "-cost"]),
                          I("summary-" + e + "-total", u[e + "-cost"] * u["num-" + e]),
                          E("pdf-4-" + e + "-total", "$ " + U((u[e + "-cost"] * u["num-" + e]).toFixed(2))),
                          (h.subtotal += W(e + "-cost") * W("num-" + e)));
                }
                for (t = 0; t < m.length; t++) {
                    e = m[t];
                    u["addon-" + e] && "checked" == u["addon-" + e]
                        ? (E("summary-" + e + "-quantity", u["quantity-" + e]),
                          I("summary-" + e + "-cost", u["amount-" + e]),
                          I("summary-" + e + "-total", u["quantity-" + e] * u["amount-" + e]),
                          E("pdf-4-" + e + "-quantity", u["quantity-" + e]),
                          E("pdf-4-" + e + "-cost", "$ " + U(u["amount-" + e])),
                          E("pdf-4-" + e + "-total", "$ " + U((u["amount-" + e] * u["quantity-" + e]).toFixed(2))),
                          (h.subtotal += u["quantity-" + e] * u["amount-" + e]))
                        : (E("summary-" + e + "-quantity", "0"), I("summary-" + e + "-cost", 0), I("summary-" + e + "-total", 0), E("pdf-4-" + e + "-quantity", "-"), E("pdf-4-" + e + "-cost", "-"), E("pdf-4-" + e + "-total", "-"));
                }
                for (t = 0; t < g.length; t++) {
                    E("summary-" + (e = g[t]) + "-quantity", u["num-toilet"]),
                        I("summary-" + e + "-cost", u[e].cost),
                        I("summary-" + e + "-total", u["num-toilet"] * u[e].cost),
                        E("pdf-4-" + e + "-quantity", u["num-toilet"]),
                        E("pdf-4-" + e + "-cost", "$ " + u[e].cost),
                        E("pdf-4-" + e + "-total", "$ " + U((u[e].cost * u["num-toilet"]).toFixed(2))),
                        (h.subtotal += u["num-toilet"] * u[e].cost);
                }
                I("summary-other-total", u["other-cost"] * u["other-quantity"]),
                    E("pdf-4-other-cost-total", "$ " + U((u["other-cost"] * u["other-quantity"]).toFixed(2))),
                    (h.subtotal += u["other-cost"] * u["other-quantity"]),
                    I("summary-subtotal", h.subtotal),
                    E("pdf-4-subtotal", "$ " + U(h.subtotal.toFixed(2))),
                    (h.totalCost = h.subtotal),
                    I("summary-total-cost", h.totalCost),
                    I("total-cost", h.totalCost),
                    E("pdf-4-total-cost", "$ " + U(h.totalCost.toFixed(2))),
                    E("pdf-cond-total-cost", "$ " + U(h.totalCost.toFixed(2))),
                    (h.roi = (h.totalCost / h.totalMoneySavings) * 12),
                    (h.propertyValue = h.totalMoneySavings / u["cap-rate"]),
                    E("roi", parseFloat(h.roi).toFixed(1)),
                    E("pdf-1-roi", parseFloat(h.roi).toFixed(1)),
                    E("pdf-2-roi", parseFloat(h.roi).toFixed(1)),
                    E("pdf-3-roi", parseFloat(h.roi).toFixed(1)),
                    E("pdf-4-roi", parseFloat(h.roi).toFixed(1)),
                    E("pdf-cond-roi", parseFloat(h.roi).toFixed(1) + " MOS"),
                    I("propety-value", h.propertyValue),
                    E("pdf-4-property-value", "$ " + U(h.propertyValue.toFixed(2))),
                    E("pdf-cond-property-value", "$ " + U(h.propertyValue.toFixed(2)));
            })(),
            (function () {
                $(".pdf-checkbox").hide(),
                    $("#pdf-1-toilet-image").attr("src", "images/product-images/toilets/" + u.toilet.productImage),
                    $("#pdf-4-toilet-image").attr("src", "images/product-images/toilets/" + u.toilet.productImage),
                    $("#pdf-cond-toilet-image").attr("src", "images/product-images/toilets/" + u.toilet.productImage),
                    E("pdf-4-toilet-name", u.toilet.name),
                    E("pdf-cond-toilet-name", u.toilet.name),
                    E("pdf-2-shower-select-name", u.shower.name),
                    $("#pdf-2-shower-image").attr("src", "images/product-images/showerheads/" + u.shower.productImage),
                    $("#pdf-4-shower-image").attr("src", "images/product-images/showerheads/" + u.shower.productImage),
                    $("#pdf-cond-shower-image").attr("src", "images/product-images/showerheads/" + u.shower.productImage),
                    E("pdf-4-shower-name", u.shower.name),
                    E("pdf-cond-shower-name", u.shower.name),
                    $("#pdf-2-faucet-kitchen-image").attr("src", "images/product-images/aerators/kitchen/" + u["faucet-kitchen"].productImage),
                    $("#pdf-4-faucet-kitchen-image").attr("src", "images/product-images/aerators/kitchen/" + u["faucet-kitchen"].productImage),
                    $("#pdf-cond-faucet-kitchen-image").attr("src", "images/product-images/aerators/kitchen/" + u["faucet-kitchen"].productImage),
                    E("pdf-4-faucet-kitchen-name", u["faucet-kitchen"].name),
                    E("pdf-cond-faucet-kitchen-name", u["faucet-kitchen"].name),
                    E("pdf-2-faucet-bathroom-select-name", u["faucet-bathroom"].name),
                    $("#pdf-2-faucet-bathroom-image").attr("src", "images/product-images/aerators/bathroom/" + u["faucet-bathroom"].productImage),
                    $("#pdf-4-faucet-bathroom-image").attr("src", "images/product-images/aerators/bathroom/" + u["faucet-bathroom"].productImage),
                    $("#pdf-cond-faucet-bathroom-image").attr("src", "images/product-images/aerators/bathroom/" + u["faucet-bathroom"].productImage),
                    E("pdf-4-faucet-bathroom-name", u["faucet-bathroom"].name),
                    E("pdf-cond-faucet-bathroom-name", u["faucet-bathroom"].name),
                    $("#pdf-3-addon-check" + u.toiletseat.index).show(),
                    $("#pdf-3-addon-check" + u.supplyline.index).show(),
                    "checked" == u["no-toilet"]
                        ? ($("#pdf-1-toilet-image").hide(),
                          $("#pdf-1-num-toilet").hide(),
                          $("#pdf-1-current-toilet-flowrate").hide(),
                          $("#pdf-4-toilet-image").hide(),
                          $("#pdf-4-toilet-name").hide(),
                          $("#pdf-cond-toilet-image").hide(),
                          $("#pdf-cond-toilet-name").hide(),
                          $("#pdf-cond-toilet-brand").hide(),
                          $("#pdf-4-num-toilet").hide(),
                          $("#pdf-4-toilet-cost").hide(),
                          $("#pdf-4-toilet-total").hide())
                        : ($("#pdf-1-toilet-image").show(),
                          $("#pdf-1-num-toilet").show(),
                          $("#pdf-1-current-toilet-flowrate").show(),
                          $("#pdf-4-toilet-image").show(),
                          $("#pdf-4-toilet-name").show(),
                          $("#pdf-cond-toilet-image").show(),
                          $("#pdf-cond-toilet-name").show(),
                          $("#pdf-cond-toilet-brand").show(),
                          $("#pdf-4-num-toilet").show(),
                          $("#pdf-4-toilet-cost").show(),
                          $("#pdf-4-toilet-total").show(),
                          $("#pdf-1-toilet-select-check" + u.toilet.index).show());
                "checked" == u["no-shower"]
                    ? ($("#pdf-2-shower-image").hide(),
                      $("#pdf-2-num-shower").hide(),
                      $("#pdf-2-current-shower-flowrate").hide(),
                      $("#pdf-4-shower-image").hide(),
                      $("#pdf-4-shower-name").hide(),
                      $("#pdf-cond-shower-image").hide(),
                      $("#pdf-cond-shower-name").hide(),
                      $("#pdf-cond-shower-brand").hide(),
                      $("#pdf-4-num-shower").hide(),
                      $("#pdf-4-shower-cost").hide(),
                      $("#pdf-4-shower-total").hide())
                    : ($("#pdf-2-shower-image").show(),
                      $("#pdf-2-num-shower").show(),
                      $("#pdf-2-current-shower-flowrate").show(),
                      $("#pdf-4-shower-image").show(),
                      $("#pdf-4-shower-name").show(),
                      $("#pdf-cond-shower-image").show(),
                      $("#pdf-cond-shower-name").show(),
                      $("#pdf-cond-shower-brand").show(),
                      $("#pdf-4-num-shower").show(),
                      $("#pdf-4-shower-cost").show(),
                      $("#pdf-4-shower-total").show(),
                      u.shower.index < 5 ? ($("#pdf-2-shower-select-check" + u.shower.index).show(), $("#pdf-2-shower-select-name").hide()) : ($("#pdf-2-shower-select-other").show(), $("#pdf-2-shower-select-name").show()));
                "checked" == u["no-faucet-kitchen"]
                    ? ($("#pdf-2-faucet-kitchen-image").hide(),
                      $("#pdf-2-num-faucet-kitchen").hide(),
                      $("#pdf-2-current-faucet-kitchen-flowrate").hide(),
                      $("#pdf-4-faucet-kitchen-image").hide(),
                      $("#pdf-4-faucet-kitchen-name").hide(),
                      $("#pdf-cond-faucet-kitchen-image").hide(),
                      $("#pdf-cond-faucet-kitchen-name").hide(),
                      $("#pdf-cond-faucet-kitchen-brand").hide(),
                      $("#pdf-4-num-faucet-kitchen").hide(),
                      $("#pdf-4-faucet-kitchen-cost").hide(),
                      $("#pdf-4-faucet-kitchen-total").hide())
                    : ($("#pdf-4-faucet-kitchen-image").show(),
                      $("#pdf-4-faucet-kitchen-name").show(),
                      $("#pdf-cond-faucet-kitchen-image").show(),
                      $("#pdf-cond-faucet-kitchen-name").show(),
                      $("#pdf-cond-faucet-kitchen-brand").show(),
                      $("#pdf-4-num-faucet-kitchen").show(),
                      $("#pdf-4-faucet-kitchen-cost").show(),
                      $("#pdf-4-faucet-kitchen-total").show(),
                      $("#pdf-2-faucet-kitchen-image").show(),
                      $("#pdf-2-num-faucet-kitchen").show(),
                      $("#pdf-2-current-faucet-kitchen-flowrate").show(),
                      $("#pdf-2-faucet-kitchen-select-check" + u["faucet-kitchen"].index).show());
                "checked" == u["no-faucet-bathroom"]
                    ? ($("#pdf-2-faucet-bathroom-image").hide(),
                      $("#pdf-2-num-faucet-bathroom").hide(),
                      $("#pdf-2-current-faucet-bathroom-flowrate").hide(),
                      $("#pdf-4-faucet-bathroom-image").hide(),
                      $("#pdf-4-faucet-bathroom-name").hide(),
                      $("#pdf-cond-faucet-bathroom-image").hide(),
                      $("#pdf-cond-faucet-bathroom-name").hide(),
                      $("#pdf-cond-faucet-bathroom-brand").hide(),
                      $("#pdf-4-num-faucet-bathroom").hide(),
                      $("#pdf-4-faucet-bathroom-cost").hide(),
                      $("#pdf-4-faucet-bathroom-total").hide())
                    : ($("#pdf-2-faucet-bathroom-image").show(),
                      $("#pdf-2-num-faucet-bathroom").show(),
                      $("#pdf-2-current-faucet-bathroom-flowrate").show(),
                      $("#pdf-4-faucet-bathroom-image").show(),
                      $("#pdf-4-faucet-bathroom-name").show(),
                      $("#pdf-cond-faucet-bathroom-image").show(),
                      $("#pdf-cond-faucet-bathroom-name").show(),
                      $("#pdf-cond-faucet-bathroom-brand").show(),
                      $("#pdf-4-num-faucet-bathroom").show(),
                      $("#pdf-4-faucet-bathroom-cost").show(),
                      $("#pdf-4-faucet-bathroom-total").show(),
                      u["faucet-bathroom"].index - 3 < 3
                          ? ($("#pdf-2-faucet-bathroom-select-check" + (u["faucet-bathroom"].index - 3)).show(), $("#pdf-2-faucet-bathroom-select-name").hide())
                          : ($("#pdf-2-faucet-bathroom-select-other").show(), $("#pdf-2-faucet-bathroom-select-name").show()));
                $.each(u, function (t, e) {
                    "checked" == e
                        ? ($("#pdf-1-" + t).show(), $("#pdf-1-amount" + t.substring(5)).show(), $("#pdf-2-" + t).show(), $("#pdf-3-" + t).show())
                        : "unchecked" == e
                        ? ($("#pdf-1-" + t).hide(), $("#pdf-1-amount" + t.substring(5)).hide(), $("#pdf-2-" + t).hide(), $("#pdf-3-" + t).hide())
                        : (E("pdf-0-" + t, e), E("pdf-1-" + t, e), E("pdf-2-" + t, e), E("pdf-3-" + t, e), E("pdf-4-" + t, e), E("pdf-cond-" + t, e)),
                        "toilet-10" == u["toilet-select"] || "toilet-11" == u["toilet-select"] ? E("pdf-cond-toilet-brand", "EcoLogic") : E("pdf-cond-toilet-brand", "STEALTH");
                }),
                    "" == u["street-address-2"] ? $("#address-3-down").css({ top: 309 }) : $("#address-3-down").css({ top: 324 });
                var t = "";
                (t = "Gals" == u["water-units"] ? "RATE / 1000 GALLONS" : "RATE / 100 CCF"),
                    E("pdf-1-water-units", t),
                    E("pdf-2-water-units", t),
                    E("pdf-3-water-units", t),
                    E("pdf-4-water-units", t),
                    E("pdf-4-deposit", "$ " + U(u.deposit)),
                    E("pdf-0-delivery-date", u["delivery-date-flip"]),
                    E("pdf-4-other-cost", "$ " + U((1 * u["other-cost"]).toFixed(2)));
            })();
    }
    function v() {
        $("input").each(function () {
            "checkbox" == $(this).attr("type") ? ($(this).prop("checked") ? (u[$(this).attr("name")] = "checked") : (u[$(this).attr("name")] = "unchecked")) : (u[$(this).attr("name")] = $(this).val());
        }),
            $("select").each(function () {
                u[$(this).attr("name")] = $(this).val();
            }),
            (u.toilet = i[e(M("toilet-select"))]),
            (u.shower = s[e(M("shower-select"))]),
            (u["faucet-kitchen"] = c[e(M("faucet-kitchen-select"))]),
            (u["faucet-bathroom"] = c[e(M("faucet-bathroom-select"))]),
            (u.toiletseat = d[e($("input[name='toiletseat']:checked").val())]),
            (u.supplyline = d[e($("input[name='supplyline']:checked").val())]),
            (u["toiletseat-val"] = $("input[name=toiletseat]:checked").val()),
            (u["supplyline-val"] = $("input[name=supplyline]:checked").val());
        var t = u["delivery-date"].substring(5, 999) + "-" + u["delivery-date"].substring(0, 4);
        u["delivery-date-flip"] = t;
    }
    function y(t) {
        var e = { currentWaterUsage: 0, futureWaterUsage: 0, gallonsSaved: 0, currentWaterSpend: 0, futureWaterSpend: 0, moneySaved: 0 },
            a = 0;
        return (
            $("#no-" + t).prop("checked") ||
                ((a = "Gals" == M("water-units") ? P("gallons-per-unit-1000") : P("gallons-per-unit-ccf")),
                (e.currentWaterUsage = W("num-people") * W("num-units") * P(t + "-time") * P(t + "-days") * W("current-" + t + "-flowrate")),
                (e.futureWaterUsage = W("num-people") * W("num-units") * P(t + "-time") * P(t + "-days") * u[t].flowrate),
                (e.gallonsSaved = parseFloat(e.currentWaterUsage) - parseFloat(e.futureWaterUsage)),
                (e.currentWaterSpend = (e.currentWaterUsage * W("water-cost")) / a),
                (e.futureWaterSpend = (e.futureWaterUsage * W("water-cost")) / a),
                (e.moneySaved = parseFloat(e.currentWaterSpend) - parseFloat(e.futureWaterSpend))),
            e
        );
    }
    function k(t) {
        var e = { currentHeatUsage: 0, futureHeatUsage: 0, heatSavings: 0 };
        return (
            "toilet" == t ||
                $("#no-" + t).prop("checked") ||
                ((e.currentHeatUsage = P("hot-water-mult-" + t) * a[t].currentWaterUsage),
                (e.futureHeatUsage = P("hot-water-mult-" + t) * a[t].futureWaterUsage),
                (e.heatSavings = parseFloat(e.currentHeatUsage) - parseFloat(e.futureHeatUsage))),
            e
        );
    }
    function b(t) {
        var e = { thermAverage: 0, kwhAverage: 0, gasSavings: 0, electricSavings: 0 };
        if ("toilet" != t && !$("#no-" + t).prop("checked")) {
            var a = W("current-" + t + "-flowrate") * P(t + "-minutes") * P(t + "-days"),
                o = u[t].flowrate * P(t + "-minutes") * P(t + "-days"),
                n = a / P(t + "-therms-existing"),
                i = o / P(t + "-therms-niagara");
            (e.thermAverage = (n + i) / 2), (e.gasSavings = r[t].heatSavings / e.thermAverage);
            var s = a / P(t + "-kwh-existing"),
                c = o / P(t + "-kwh-niagara");
            (e.kwhAverage = (s + c) / 2), (e.electricSavings = r[t].heatSavings / e.kwhAverage);
            P(t + "-therms-existing"), P("cost-per-therm"), P(t + "-therms-niagara"), P("cost-per-therm"), P(t + "-kwh-existing"), P("cost-per-kwh"), P(t + "-kwh-niagara"), P("cost-per-kwh");
        }
        return e;
    }
    function x(t) {
        var e = { moneySavingsGas: 0, moneySavingsElectric: 0 };
        return "toilet" == t || $("#no-" + t).prop("checked") || ((e.moneySavingsGas = o[t].gasSavings * W("heat-cost")), (e.moneySavingsElectric = o[t].electricSavings * W("heat-cost"))), e;
    }
    function S() {}
    function F() {}
    function C() {}
    function G() {
        for (var t = 0; t < f.length; t++) (p = f[t]), q(p + "-cost", u[p].cost);
    }
    function U(t) {
        return t.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }
    function P(t) {
        return n.find("constants")[0].attributes[t].value;
    }
    function M(t) {
        return $('select[name="' + t + '"]').val();
    }
    function W(t) {
        return $('input[name="' + t + '"]').val();
    }
    function e(t) {
        return t.substr(t.indexOf("-") + 1);
    }
    function I(t, e) {
        $("#" + t).text(U(parseFloat(e).toFixed(2)));
    }
    function E(t, e) {
        "" != e ? $("#" + t).text(e) : $("#" + t).text("");
    }
    function q(t, e) {
        $('input[name="' + t + '"]')
            .val(e)
            .change();
    }
    function H(t, e) {
        $('select[name="' + t + '"]')
            .val(e)
            .change();
    }
    $("#tempDiv").load("xml/reference.xml", function (t, e, a) {
        if ("success" == e) {
            var o = $.parseXML($("#tempDiv").html());
            (n = $(o)).find("toilet").each(function (t) {
                var e = { index: t, name: $(this).find("name").text(), flowrate: $(this).find("flowrate").text(), cost: $(this).find("cost").text(), altCost: "none", productImage: $(this).find("product-image").text() };
                (i[t] = e), $('select[name="toilet-select"]').append($("<option>", { value: "toilet-" + e.index, text: e.name }));
            }),
                n.find("showerhead").each(function (t) {
                    var e = { index: t, name: $(this).find("name").text(), flowrate: $(this).find("gpm").text(), cost: $(this).find("cost").text(), altCost: "none", productImage: $(this).find("product-image").text() };
                    (s[t] = e), $('select[name="shower-select"]').append($("<option>", { value: "showerhead-" + e.index, text: e.name }));
                }),
                n.find("faucet").each(function (t) {
                    var e = {
                        index: t,
                        name: $(this).find("name").text(),
                        flowrate: $(this).find("gpm").text(),
                        cost: $(this).find("cost").text(),
                        loc: $(this)[0].attributes.location.value,
                        altCost: "none",
                        productImage: $(this).find("product-image").text(),
                    };
                    (c[t] = e), $('select[name="faucet-' + e.loc + '-select"]').append($("<option>", { value: "faucet-" + e.index, text: e.name }));
                }),
                n.find("addon").each(function (t) {
                    var e = {
                        index: t,
                        name: $(this).find("name").text(),
                        description: $(this).find("description").text(),
                        description2: $(this).find("description2").text(),
                        cost: $(this).find("cost").text(),
                        unit: $(this).find("unit").text(),
                        type: $(this)[0].attributes.type.value,
                        check: $(this)[0].attributes.check.value,
                    };
                    (d[t] = e),
                        $("#" + e.type + "-select").append(
                            $(
                                '<input type="radio" name=' +
                                    e.type +
                                    " value=addon-" +
                                    e.index +
                                    " " +
                                    e.check +
                                    '/> <div class="c-form-addon-group"><span class="c-form-addon-name" style="text-transform:uppercase">' +
                                    e.name +
                                    "</span></br>" +
                                    e.description +
                                    "</br>" +
                                    e.description2 +
                                    "</br>Price : " +
                                    e.cost +
                                    " " +
                                    e.unit +
                                    "</div>"
                            )
                        );
                }),
                document.location.search.length
                    ? ((url = window.location.href),
                      (selects = (function (t) {
                          function e(t) {
                              return decodeURIComponent(t.replace(n, " "));
                          }
                          for (var a, o = /([^&=]+)=?([^&]*)/g, n = /\+/g, i = {}; (a = o.exec(t)); ) {
                              var s = e(a[1]),
                                  c = e(a[2]);
                              "[]" === s.substring(s.length - 2) ? ((s = s.substring(0, s.length - 2)), (i[s] || (i[s] = [])).push(c)) : (i[s] = c);
                          }
                          return i;
                      })(url.split("?")[1] || "")),
                      console.log(selects),
                      console.log("update"),
                      $.each(selects, function (t, e) {
                          q(t, e), H(t, e), "checked" == e && "toiletseat[check]" != t && "supplyline[check]" != t && $("input[name=" + t + "]").prop("checked", !0);
                      }),
                      $("input[name='toiletseat'][value=" + selects["toiletseat-val"] + "]").prop("checked", !0),
                      $("input[name='supplyline'][value=" + selects["supplyline-val"] + "]").prop("checked", !0))
                    : n.find("defaults").each(function () {
                          $.each(this.attributes, function (t, e) {
                              q(e.name, e.value), H(e.name, e.value);
                          });
                      }),
                v(),
                G(),
                $("select").change(w),
                $("input").change(w),
                $("select[name=toilet-select]").change(function () {
                    q("toilet-cost", u.toilet.cost), (u.toilet.altCost = "none");
                }),
                $("select[name=shower-select]").change(function () {
                    q("shower-cost", u.shower.cost), (u.shower.altCost = "none");
                }),
                $("select[name=faucet-kitchen-select]").change(function () {
                    q("faucet-kitchen-cost", u["faucet-kitchen"].cost), (u["faucet-kitchen"].altCost = "none");
                }),
                $("select[name=faucet-bathroom-select]").change(function () {
                    q("faucet-bathroom-cost", u["faucet-bathroom"].cost), (u["faucet-bathroom"].altCost = "none");
                }),
                $("input[name=toilet-cost]").change(function () {
                    u.toilet.altCost = W("toilet-cost");
                }),
                $("input[name=shower-cost]").change(function () {
                    u.shower.altCost = W("shower-cost");
                }),
                $("input[name=faucet-kitchen-cost]").change(function () {
                    u["faucet-kitchen"].altCost = W("faucet-kitchen-cost");
                }),
                $("input[name=faucet-bathroom-cost]").change(function () {
                    u["faucet-bathroom"].altCost = W("faucet-bathroom-cost");
                }),
                $('input[name="num-units"]').change(S),
                $("select[name=heat-units]").change(F),
                $("select[name=water-units]").change(C),
                w();
        }
    });
});
//# sourceMappingURL=sas-calc.js.map
