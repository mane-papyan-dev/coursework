/* interactions.js — pointer glow on cards + click ripple on buttons. No dependencies. */
(function () {
  "use strict";

  var CARDS = ".metric, .panel, .summary-card";
  var BUTTONS = ".neo-action, .secondary-action";

  // Spotlight position follows the pointer inside a card
  document.addEventListener("pointermove", function (e) {
    var card = e.target.closest && e.target.closest(CARDS);
    if (!card) return;
    var r = card.getBoundingClientRect();
    card.style.setProperty("--mx", e.clientX - r.left + "px");
    card.style.setProperty("--my", e.clientY - r.top + "px");
  }, { passive: true });

  // Ripple on button click
  document.addEventListener("pointerdown", function (e) {
    var btn = e.target.closest && e.target.closest(BUTTONS);
    if (!btn || btn.disabled) return;
    var r = btn.getBoundingClientRect();
    var size = Math.max(r.width, r.height);
    var dot = document.createElement("span");
    dot.className = "ripple";
    dot.style.width = dot.style.height = size + "px";
    dot.style.left = e.clientX - r.left - size / 2 + "px";
    dot.style.top = e.clientY - r.top - size / 2 + "px";
    btn.appendChild(dot);
    setTimeout(function () { dot.remove(); }, 600);
  });
})();

/* dialogs.js — modals (add / edit / delete / details), toasts, product form pages,
   sale details, auth screens and role-based access. No dependencies. */
(function () {
  "use strict";

  /* ---------- helpers ---------- */
  var inPages = location.pathname.indexOf("/pages/") > -1;
  var page = (location.pathname.split("/").pop() || "index.html").replace(".html", "") || "index";
  function go(name) {
    if (name === "index") return inPages ? "../index.html" : "index.html";
    return (inPages ? "" : "pages/") + name + ".html";
  }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function store(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) {} return null; }
  function flashSet(o) { store("neo-flash", JSON.stringify(o)); }
  function flashGet() { var v = store("neo-flash"); store("neo-flash", null); try { return v ? JSON.parse(v) : null; } catch (e) { return null; } }

  function toast(msg) {
    var old = $(".toast"); if (old) old.remove();
    var t = document.createElement("div");
    t.className = "toast"; t.setAttribute("role", "status");
    t.innerHTML = icon("check") + "<span>" + esc(msg) + "</span>";
    document.body.appendChild(t);
    setTimeout(function () { t.classList.add("out"); setTimeout(function () { t.remove(); }, 320); }, 3200);
  }
  function setSub(msg) {
    var h = $(".page-heading > div") || $(".page-heading");
    if (!h) return;
    var p = $("p", h);
    if (!p) { p = document.createElement("p"); h.appendChild(p); }
    p.textContent = msg;
  }
  function today() { return "21 Sep 2026"; }

  /* ---------- modal ---------- */
  var lastFocus = null;
  function closeModal() {
    var o = $(".modal-overlay"); if (o) o.remove();
    document.removeEventListener("keydown", onEsc);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function onEsc(e) { if (e.key === "Escape") closeModal(); }

  function fieldHTML(f, i) {
    var id = "mf-" + i, req = f.req ? " *" : "", ro = f.readonly ? " readonly" : "", ph = f.ph ? ' placeholder="' + esc(f.ph) + '"' : "", v = esc(f.value || "");
    var ctl;
    if (f.type === "textarea") ctl = '<textarea class="text-input" id="' + id + '" name="' + f.k + '"' + ph + ro + ">" + v + "</textarea>";
    else if (f.type === "select") {
      ctl = '<div class="select"><select id="' + id + '" name="' + f.k + '">' + (f.ph ? '<option value="">' + esc(f.ph) + "</option>" : "") + f.options.map(function (o) {
        return "<option" + (o === f.value ? " selected" : "") + ">" + esc(o) + "</option>";
      }).join("") + "</select>" + icon("chev", "chev") + "</div>";
    } else ctl = '<input class="text-input" id="' + id + '" name="' + f.k + '" type="' + (f.type || "text") + '" value="' + v + '"' + ph + ro + ">";
    return '<label class="field" data-k="' + f.k + '"><span>' + esc(f.label) + req + "</span>" + ctl + '<em class="err">' + (f.type === "email" ? "Enter a valid email address." : f.type === "number" ? "Enter a number above 0." : "This field is required.") + "</em></label>";
  }

  /* opts: title, sub (confirmations only), fields[], submit, cancel, danger, onSubmit(values) */
  function openDialog(opts) {
    closeModal();
    lastFocus = document.activeElement;
    var o = document.createElement("div");
    o.className = "modal-overlay";
    var body = (opts.fields || []).map(fieldHTML).join("");
    o.innerHTML =
      '<form class="modal' + (opts.small ? " small" : "") + '" role="dialog" aria-modal="true" aria-label="' + esc(opts.title) + '" novalidate>' +
      "<h2>" + esc(opts.title) + "</h2>" +
      (opts.sub ? '<p class="modal-sub">' + esc(opts.sub) + "</p>" : "") + body +
      '<div class="modal-actions">' +
      (opts.cancel === false ? "" : '<button type="button" class="secondary-action" data-close>' + esc(opts.cancel || "Cancel") + "</button>") +
      (opts.submit ? '<button type="submit" class="neo-action' + (opts.danger ? " danger-solid" : "") + '">' + esc(opts.submit) + "</button>" : "") +
      "</div></form>";
    document.body.appendChild(o);
    document.addEventListener("keydown", onEsc);
    o.addEventListener("mousedown", function (e) { if (e.target === o) closeModal(); });
    $$("[data-close]", o).forEach(function (b) { b.addEventListener("click", closeModal); });
    var form = $("form", o);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var vals = {}, ok = true;
      (opts.fields || []).forEach(function (f, i) {
        var el = $("#mf-" + i, form), wrap = el.closest(".field"), v = el.value.trim();
        var bad = (f.req && !v) || (f.type === "email" && v && !/^\S+@\S+\.\S+$/.test(v)) || (f.type === "number" && v && !(Number(v) > 0));
        wrap.classList.toggle("invalid", bad);
        if (bad) ok = false;
        vals[f.k] = v;
      });
      if (!ok) { var first = $(".field.invalid input, .field.invalid textarea, .field.invalid select", form); if (first) first.focus(); return; }
      closeModal();
      if (opts.onSubmit) opts.onSubmit(vals);
    });
    var first = $("input:not([readonly]), textarea, select", form) || $(".modal-actions button:last-child", form);
    if (first) setTimeout(function () { first.focus(); }, 30);
    return o;
  }

  function confirmDelete(noun, label, onYes) {
    openDialog({
      title: "Delete " + noun + "?", small: true, danger: true, submit: "Delete " + noun,
      sub: t("Are you sure you want to delete this " + noun + " ({name})? This cannot be undone.", { name: label }),
      onSubmit: onYes
    });
  }

  /* ---------- list pages ---------- */
  var LINKS = function (view, del) {
    return '<a href="#" data-act="' + (view ? "view" : "edit") + '">' + (view ? "View" : "Edit") + "</a>" + (del ? '<a class="danger" href="#" data-act="delete">Delete</a>' : "");
  };
  var DEL = '<a class="danger admin-only" href="#" data-act="delete">Delete</a>';   /* hidden for managers in style.css */
  /* one entry per page; the field names follow the database columns */
  var CFG = {
    categories: {
      noun: "category", save: "Save category",
      fields: [{ k: "title", label: "Category name", req: 1, ph: "Enter category name" }],
      cols: { title: 0 },
      row: function (v) { return [v.title, "0", today(), LINKS(false, true)]; },
      label: function (v) { return v.title; }
    },
    customers: {
      noun: "customer", save: "Save customer",
      fields: [{ k: "first_name", label: "First name", req: 1, ph: "Enter first name" }, { k: "last_name", label: "Last name", req: 1, ph: "Enter last name" }, { k: "email", label: "Email address", type: "email", ph: "Enter email address" }, { k: "phone", label: "Phone", ph: "Enter phone number" }],
      cols: { first_name: 0, last_name: 1, email: 2, phone: 3 },
      row: function (v) { return [v.first_name, v.last_name, v.email, v.phone, today(), LINKS() + DEL]; },
      label: function (v) { return v.first_name + " " + v.last_name; }
    },
    vendors: {
      noun: "vendor", save: "Save vendor",
      fields: [{ k: "title", label: "Vendor name", req: 1, ph: "Enter vendor name" }, { k: "country", label: "Country", req: 1, ph: "Enter country" }],
      cols: { title: 0, country: 1 },
      row: function (v) { return [v.title, v.country, today(), LINKS() + DEL]; },
      label: function (v) { return v.title; }
    },
    warehouses: {
      noun: "warehouse", save: "Save warehouse",
      fields: [{ k: "title", label: "Warehouse name", req: 1, ph: "Enter warehouse name" }, { k: "type", label: "Type", req: 1, ph: "Enter warehouse type" }, { k: "volume", label: "Volume", req: 1, ph: "Enter volume (m³)" }],
      cols: { title: 0, type: 1, volume: 2 },
      row: function (v) { return [v.title, v.type, v.volume, today(), DEL]; },
      label: function (v) { return v.title; }
    }
  };

  function tbody() { return $("table tbody"); }
  function cellsOf(tr) { return $$("td", tr); }
  function newRow(cells) {
    var tr = document.createElement("tr");
    tr.innerHTML = cells.map(function (c) {
      return /^<a /.test(c) ? '<td class="row-links' + (c === DEL ? " admin-only" : "") + '">' + c + "</td>" : "<td>" + esc(c) + "</td>";
    }).join("");
    tr.className = "flash-row";
    return tr;
  }
  function rowValues(cfg, tr) {
    var c = cellsOf(tr), v = {};
    Object.keys(cfg.cols).forEach(function (k) { v[k] = c[cfg.cols[k]].textContent.trim(); });
    return v;
  }
  function withValues(fields, vals) {
    return fields.map(function (f) { var g = {}; for (var k in f) g[k] = f[k]; g.value = vals[f.k] || ""; return g; });
  }
  function done(msg) { setSub(msg); toast(msg); }
  function Cap(w) { return w.charAt(0).toUpperCase() + w.slice(1); }

  function initList() {
    var cfg = CFG[page];
    document.addEventListener("click", function (e) {
      var add = e.target.closest(".page-heading .neo-action, .panel-heading .actions .neo-action");
      if (add) {
        e.preventDefault();
        openDialog({
          title: "Add " + cfg.noun, fields: cfg.fields, submit: cfg.save,
          onSubmit: function (v) {
            var tr = newRow(cfg.row(v)); tbody().appendChild(tr);
            done(t(Cap(cfg.noun) + " “{name}” added.", { name: cfg.label(v) }));
            tr.scrollIntoView({ block: "nearest", behavior: "smooth" });
          }
        });
        return;
      }
      var act = e.target.closest("[data-act]");
      var tr = act && act.closest("tr"); if (!tr || !tbody().contains(tr)) return;
      e.preventDefault();
      if (act.dataset.act === "edit") {
        openDialog({
          title: "Edit " + cfg.noun, fields: withValues(cfg.fields, rowValues(cfg, tr)), submit: "Save changes",
          onSubmit: function (v) {
            var c = cellsOf(tr); Object.keys(cfg.cols).forEach(function (k) { c[cfg.cols[k]].textContent = v[k]; });
            tr.classList.remove("flash-row"); void tr.offsetWidth; tr.classList.add("flash-row");
            done(t(Cap(cfg.noun) + " “{name}” updated.", { name: cfg.label(v) }));
          }
        });
      } else if (act.dataset.act === "delete") {
        var name = cfg.label(rowValues(cfg, tr));
        confirmDelete(cfg.noun, name, function () { tr.remove(); done(t(Cap(cfg.noun) + " “{name}” deleted.", { name: name })); });
      }
    });
  }

  /* purchases: id, date, product, quantity, price, vendor, total */
  function money(n) { return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function initPurchases() {
    document.addEventListener("click", function (e) {
      var add = e.target.closest(".page-heading .neo-action");
      if (add) {
        e.preventDefault();
        var vendors = $$("table tbody tr").map(function (r) { return cellsOf(r)[5].textContent.trim(); }).filter(function (x, i, a) { return a.indexOf(x) === i; });
        openDialog({
          title: "Add purchase", submit: "Save purchase",
          fields: [
            { k: "vendor", label: "Vendor", req: 1, type: "select", options: vendors, ph: "Select vendor" },
            { k: "product", label: "Product", req: 1, ph: "Enter product name" },
            { k: "qty", label: "Quantity", req: 1, type: "number", ph: "Enter quantity" },
            { k: "price", label: "Price per unit ($)", req: 1, type: "number", ph: "Enter unit price" }
          ],
          onSubmit: function (v) {
            var max = 0; $$("table tbody tr").forEach(function (r) { var n = parseInt(cellsOf(r)[0].textContent.replace(/\D/g, ""), 10); if (n > max) max = n; });
            var id = "PO-" + String(max + 1).padStart(5, "0");
            var tr = newRow([id, today(), v.product, v.qty, money(Number(v.price)), v.vendor, money(v.qty * v.price), LINKS(true, true)]);
            tbody().appendChild(tr);
            done(t("Purchase {id} added.", { id: id }));
          }
        });
        return;
      }
      var act = e.target.closest("[data-act]");
      var tr = act && act.closest("tr"); if (!tr || !tbody().contains(tr)) return;
      e.preventDefault();
      var c = cellsOf(tr), id = c[0].textContent.trim();
      if (act.dataset.act === "view") {
        openDialog({
          title: "Purchase details", cancel: "Close",
          fields: [
            { k: "a", label: "Vendor", readonly: 1, value: c[5].textContent.trim() },
            { k: "b", label: "Product", readonly: 1, value: c[2].textContent.trim() },
            { k: "c", label: "Quantity × price", readonly: 1, value: c[3].textContent.trim() + " × " + c[4].textContent.trim() },
            { k: "d", label: "Purchase total", readonly: 1, value: c[6].textContent.trim() }
          ]
        });
      } else if (act.dataset.act === "delete") {
        confirmDelete("purchase", id, function () { tr.remove(); done(t("Purchase {id} deleted.", { id: id })); });
      }
    });
  }

  /* products + sales */
  function productParams(tr) {
    var c = cellsOf(tr);
    return "name=" + encodeURIComponent(c[0].textContent.trim()) + "&artikul=" + encodeURIComponent(c[1].textContent.trim()) + "&category=" + encodeURIComponent(c[2].textContent.trim()) +
      "&qty=" + encodeURIComponent(c[3].textContent.trim()) + "&price=" + encodeURIComponent(c[4].textContent.replace("$", "").trim()) +
      "&vendor=" + encodeURIComponent(c[5].textContent.trim());
  }
  function stockStatus(q) {
    q = parseInt(q, 10) || 0;
    return q === 0 ? '<span class="status unpaid">Out of stock</span>' : q <= 10 ? '<span class="status partial">Low stock</span>' : '<span class="status paid">In stock</span>';
  }
  function initProducts() {
    var f = flashGet();
    if (f && f.type === "product") {
      var v = f.v, tr;
      var html = "<td>" + esc(v.name) + "</td><td>" + esc(v.artikul) + "</td><td>" + esc(v.category) + "</td><td>" + esc(v.qty) + "</td><td>$" + esc(Number(v.price || 0).toFixed(2)) + "</td><td>" + esc(v.vendor) + "</td><td>" + stockStatus(v.qty) + '</td><td class="row-links"><a href="#">Edit</a><a class="danger" href="#">Delete</a></td>';
      if (f.old) {
        $$("tbody tr").some(function (r) { if (cellsOf(r)[0].textContent.trim() === f.old) { tr = r; return true; } });
        if (tr) tr.innerHTML = html;
      }
      if (!tr) { tr = document.createElement("tr"); tr.innerHTML = html; tbody().appendChild(tr); }
      tr.className = "flash-row";
      setSub(f.msg); toast(f.msg);
    }
    document.addEventListener("click", function (e) {
      var add = e.target.closest(".page-heading .neo-action");
      if (add) { e.preventDefault(); location.href = go("add-product"); return; }
      var a = e.target.closest(".row-links a"); if (!a) return;
      var tr = a.closest("tr"); e.preventDefault();
      if (a.classList.contains("danger")) {
        var name = cellsOf(tr)[0].textContent.trim();
        confirmDelete("product", name, function () { tr.remove(); var m = t("Product “{name}” deleted.", { name: name }); setSub(m); toast(m); });
      } else location.href = go("edit-product") + "?" + productParams(tr);
    });
  }
  function initSales() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest(".row-links a"); if (!a) return;
      var tr = a.closest("tr"), c = cellsOf(tr); e.preventDefault();
      if (a.classList.contains("danger")) {
        var id = c[0].textContent.trim();
        confirmDelete("sale", id, function () { tr.remove(); var m = t("Sale {id} deleted.", { id: id }); setSub(m); toast(m); });
      } else {
        location.href = go("sale-details") + "?id=" + encodeURIComponent(c[0].textContent.trim()) + "&date=" + encodeURIComponent(c[1].textContent.trim()) +
          "&product=" + encodeURIComponent(c[2].textContent.trim()) + "&qty=" + encodeURIComponent(c[3].textContent.trim()) +
          "&total=" + encodeURIComponent(c[4].textContent.replace(/[$,]/g, "").trim()) + "&customer=" + encodeURIComponent(c[5].textContent.trim());
      }
    });
  }

  /* users: edit dialog (capture so it wins over the form on the page) */
  var ROLES = ["Admin", "Manager", "Warehouse Worker"];
  function initUsers() {
    document.addEventListener("click", function (e) {
      var b = e.target.closest("#u-table [data-act=edit]"); if (!b) return;
      e.stopPropagation(); e.preventDefault();
      var tr = b.closest("tr"), c = cellsOf(tr), full = c[0].textContent.trim(), sp = full.indexOf(" ");
      openDialog({
        title: "Edit user", submit: "Save changes",
        fields: [
          { k: "first_name", label: "First name", req: 1, value: sp < 0 ? full : full.slice(0, sp) },
          { k: "last_name", label: "Last name", req: 1, value: sp < 0 ? "" : full.slice(sp + 1) },
          { k: "username", label: "Username", req: 1, value: c[1].textContent.trim() },
          { k: "role", label: "Role", type: "select", options: ROLES, value: enText(c[2]) }
        ],
        onSubmit: function (v) {
          c[0].textContent = v.first_name + " " + v.last_name; c[1].textContent = v.username; c[2].textContent = v.role;
          tr.classList.add("flash-row"); done(t("User “{name}” updated.", { name: v.first_name + " " + v.last_name }));
        }
      });
    }, true);
  }

  function initUserDelete() {
    document.addEventListener("click", function (e) {
      var b = e.target.closest("#u-table [data-act=delete]"); if (!b) return;
      e.preventDefault();
      var tr = b.closest("tr"), name = cellsOf(tr)[0].textContent.trim();
      confirmDelete("user", name, function () {
        tr.remove();
        var n = $$("#u-table tbody tr").filter(function (r) { return r.style.display !== "none"; }).length;
        $("#u-count").textContent = t(n === 1 ? "{n} user" : "{n} users", { n: n });
        done(t("User “{name}” deleted.", { name: name }));
      });
    });
  }
  function initReports() {
    document.addEventListener("click", function (e) {
      var b = e.target.closest(".history [data-act=delete]"); if (!b) return;
      e.preventDefault();
      var tr = b.closest("tr"), c = cellsOf(tr), name = c[0].textContent.trim();
      confirmDelete("report", t(name) + " · " + t(c[1].textContent.trim()), function () { tr.remove(); done(t("Report “{name}” deleted.", { name: name })); });
    });
  }

  /* ---------- product form pages ---------- */
  function initProductForm() {
    var q = new URLSearchParams(location.search), edit = page === "edit-product";
    var form = $("#product-form"); if (!form) return;
    if (edit) {
      ["name", "artikul", "category", "vendor", "price", "qty"].forEach(function (k) {
        var el = $("[name=" + k + "]", form), v = q.get(k);
        if (el && v !== null) el.value = v;
      });
    }
    $$("[data-back]").forEach(function (b) { b.addEventListener("click", function (e) { e.preventDefault(); location.href = go("products"); }); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true, v = {};
      $$("[name]", form).forEach(function (el) {
        var req = el.hasAttribute("required"), bad = req && !el.value.trim();
        if (el.name === "price" && el.value && !(Number(el.value) >= 0)) bad = true;                /* must be a number, not negative */
        if (el.name === "qty" && el.value && !/^\d+$/.test(el.value.trim())) bad = true;           /* whole number, not negative */
        el.closest(".field").classList.toggle("invalid", bad);
        if (bad) ok = false; v[el.name] = el.value.trim();
      });
      if (!ok) { var f = $(".field.invalid input, .field.invalid select", form); if (f) f.focus(); return; }
      flashSet({ type: "product", old: edit ? q.get("name") : null, v: v, msg: t(edit ? "Product “{name}” updated." : "Product “{name}” added.", { name: v.name }) });
      location.href = go("products");
    });
  }

  /* ---------- sale details ---------- */
  function initSale() {
    var q = new URLSearchParams(location.search);
    var id = q.get("id") || "SL-10481", customer = q.get("customer") || "Anna Poghosyan", date = q.get("date") || "21 Sep 2026";
    var product = q.get("product") || "Wireless Keyboard", qty = parseInt(q.get("qty"), 10) || 2, total = parseFloat(q.get("total")) || 249.5;
    var paid = Math.min(100, Math.round(total / 2)), pays = [];
    if (paid > 0) { var p1 = Math.round(paid * 0.6); pays = [{ d: "21 Sep, 09:18", r: "PAY-20841", m: "Cash", a: p1 }, { d: "21 Sep, 11:05", r: "PAY-20845", m: "Bank transfer", a: paid - p1 }]; }
    function set(id2, v) { var el = $("#" + id2); if (el) el.textContent = v; }
    set("sd-title", t("Sale {id}", { id: id })); set("sd-sub", customer + " · " + t(date) + ", 09:18");
    set("sd-customer", customer); set("sd-address", "12 Abovyan St, Yerevan"); set("sd-discount", "0%"); set("sd-order-date", date);
    set("sd-product", product); set("sd-qty", qty); set("sd-unit", money(total / qty)); set("sd-line", money(total)); set("sd-total", money(total)); set("pay-total", money(total));
    function render() {
      var paidNow = pays.reduce(function (s, p) { return s + p.a; }, 0), pending = Math.max(0, total - paidNow);
      set("pay-paid", money(paidNow)); set("pay-pending", money(pending));
      var st = $("#sd-status"); st.textContent = pending === 0 ? "Paid" : paidNow > 0 ? "Partially Paid" : "Unpaid";
      st.className = "status " + (pending === 0 ? "paid" : paidNow > 0 ? "partial" : "unpaid");
      set("pay-count", t(pays.length === 1 ? "{n} recorded payment" : "{n} recorded payments", { n: pays.length }) + " · " + t("{sum} collected to date", { sum: money(paidNow) }));
      $("#pay-body").innerHTML = pays.map(function (p) { return "<tr><td>" + esc(p.d) + "</td><td>" + esc(p.r) + "</td><td>" + esc(p.m) + "</td><td>" + money(p.a) + '</td><td><span class="status paid">Paid</span></td></tr>'; }).join("") || '<tr><td colspan="5">No payments recorded yet.</td></tr>';
      var amt = $("#pay-amount"); amt.value = pending.toFixed(2); amt.disabled = pending === 0;
      $("#pay-submit").disabled = pending === 0;
      upd();
    }
    function upd() {
      var paidNow = pays.reduce(function (s, p) { return s + p.a; }, 0), pending = Math.max(0, total - paidNow), a = parseFloat($("#pay-amount").value) || 0;
      var newPaid = paidNow + a, left = Math.max(0, total - newPaid);
      $("#pay-after").textContent = t("Amount paid: {paid} · Balance: {left}. The sale will be marked {status} after you save this payment.", { paid: money(newPaid), left: money(left), status: left === 0 ? "Paid" : "Partially Paid" });
    }
    $("#pay-amount").addEventListener("input", upd);
    $("#pay-cancel").addEventListener("click", function () { location.href = go("sales"); });
    $$("[data-back]").forEach(function (b) { b.addEventListener("click", function (e) { e.preventDefault(); location.href = go("sales"); }); });
    $("#pay-invoice").addEventListener("click", function () { toast(t("Invoice for {id} is ready (prototype).", { id: id })); });
    $("#pay-submit").addEventListener("click", function () {
      var paidNow = pays.reduce(function (s, p) { return s + p.a; }, 0), pending = total - paidNow;
      var a = parseFloat($("#pay-amount").value), wrap = $("#pay-amount").closest(".field");
      var bad = !(a > 0) || a > pending + 0.001; wrap.classList.toggle("invalid", bad);
      if (bad) { $("#pay-amount").focus(); return; }
      pays.push({ d: t("21 Sep, {time}", { time: new Date().toTimeString().slice(0, 5) }), r: "PAY-" + (20846 + pays.length), m: $("#pay-method").value, a: a });
      render(); toast(t("Payment of {sum} recorded.", { sum: money(a) }));
    });
    render();
  }

  /* ---------- auth ---------- */
  /* shows the real reason under each field: empty, bad email, short password, passwords differ */
  function validateAuth(form) {
    var ok = true;
    function check(el, msg) {
      var field = el.closest(".field");
      field.classList.toggle("invalid", !!msg);
      if (msg) { $("em", field).textContent = msg; ok = false; }
    }
    $$("[data-req]", form).forEach(function (el) {
      var v = el.value.trim(), msg = "";
      if (!v) msg = "This field is required.";
      else if (el.type === "email" && !/^\S+@\S+\.\S+$/.test(v)) msg = "Enter a valid email address.";
      else if (el.name === "password" && v.length < 8) msg = "Password must be at least 8 characters.";
      else if (el.name === "confirm" && v !== $("[name=password]", form).value.trim()) msg = "Passwords do not match.";
      check(el, msg);
    });
    return ok;
  }
  function initAuth() {
    var note = store("neo-auth-note");
    if (note && $(".auth-form")) { store("neo-auth-note", null); toast(note); }
    $$("[data-role]").forEach(function (b) {
      b.addEventListener("click", function () {
        var form = $("#login-form"), ok = true;
        $$("[data-req]", form).forEach(function (el) { var bad = !el.value.trim(); el.closest(".field").classList.toggle("invalid", bad); if (bad) ok = false; });
        if (!ok) { $("[data-req]", form).focus(); return; }
        $$("[data-role]").forEach(function (x) { x.classList.toggle("on", x === b); });
        store("neo-role", b.dataset.role);
        location.href = b.dataset.role === "worker" ? go("inventory") : go("index");
      });
    });
    var reg = $("#register-form");
    if (reg) reg.addEventListener("submit", function (e) {
      e.preventDefault(); if (!validateAuth(reg)) return;
      store("neo-auth-note", "Account created. Sign in to continue."); location.href = go("login");
    });
    var fg = $("#forgot-form");
    if (fg) fg.addEventListener("submit", function (e) {
      e.preventDefault(); if (!validateAuth(fg)) return;
      openDialog({
        title: "Check your email", small: true, cancel: false, submit: "Back to sign in",
        sub: "If an account exists for this email address, you’ll receive a password reset link. Follow the link to choose a new password.",
        onSubmit: function () { location.href = go("login"); }
      });
      var m = $(".modal"); if (m) { var p = document.createElement("p"); p.className = "modal-sub"; p.style.fontSize = "12px"; p.textContent = "Can’t find it? Check your spam folder or contact your administrator."; m.insertBefore(p, $(".modal-actions", m)); }
    });
  }

  /* ---------- role-based access ----------
     Admin: everything.  Manager: daily work, but no Users / Statistics pages, no deleting sales or
     purchases and no adding warehouses (see the role-manager rules in style.css).  Worker: inventory only. */
  var PEOPLE = {
    admin: { label: "Admin", name: "Mane Papyan", initials: "MP" },
    manager: { label: "Manager", name: "Lilit Movsisyan", initials: "LM" },
    worker: { label: "Warehouse Worker", name: "Aram Karapetyan", initials: "AK" }
  };
  function initRole() {
    var role = store("neo-role") || "admin", who = PEOPLE[role] || PEOPLE.admin;
    document.body.setAttribute("data-role", role);
    var prof = $(".profile");
    if (prof) {
      $(".avatar", prof).textContent = who.initials;
      $("small", prof).textContent = who.label;
      prof.querySelector("span:last-child").firstChild.nodeValue = who.name;
    }
    $$(".logout").forEach(function (a) { a.setAttribute("href", go("login")); a.addEventListener("click", function () { store("neo-role", null); }); });

    var allowed = { admin: null, manager: ["users", "statistics"], worker: ["inventory"] }[role];
    if (!allowed) return;
    var hidden = role === "worker" ? function (p) { return p !== "inventory"; } : function (p) { return allowed.indexOf(p) > -1; };
    if (hidden(page)) { location.replace(go(role === "worker" ? "inventory" : "index")); return; }
    $$(".neo-nav a").forEach(function (a) {
      var target = a.getAttribute("href").split("/").pop().replace(".html", "");
      if (hidden(target)) a.style.display = "none";
    });
    if (role !== "worker") return;
    var side = $(".neo-sidebar");
    if (side && !$(".role-note", side)) {
      var n = document.createElement("div"); n.className = "role-note panel";
      n.style.cssText = "margin:14px 12px;padding:12px 14px;font-size:12px;line-height:1.5;color:var(--text-soft)";
      n.innerHTML = '<strong style="display:block;margin-bottom:4px;color:var(--text-strong)">Inventory access only</strong>View products, adjust quantities and review stock movements.';
      side.appendChild(n);
    }
    var tr = $('.mode-grid [data-mode="transfer"]'), addBtn = $('.mode-grid [data-mode="add"]');
    if (tr) tr.style.display = "none";
    if (addBtn) addBtn.click();
  }

  /* ---------- boot ---------- */
  function boot() {
    if (page === "login" || page === "register" || page === "forgot-password") return initAuth();
    initRole();
    if (CFG[page]) initList();
    if (page === "purchases") initPurchases();
    if (page === "products") initProducts();
    if (page === "sales") initSales();
    if (page === "users") { initUsers(); initUserDelete(); }
    if (page === "reports") initReports();
    if (page === "add-product" || page === "edit-product") initProductForm();
    if (page === "sale-details") initSale();
  }
  document.addEventListener("DOMContentLoaded", boot);   /* after i18n.js has defined t() */
})();
