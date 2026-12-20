/* interactions.js — pointer glow on cards + click ripple on buttons. No dependencies. */
(function () {
  "use strict";

  var CARDS = ".metric, .panel, .summary-card";
  var BUTTONS = ".neo-action, .secondary-action, .row-action, .wh-btn";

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
  var CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg>';
  var CHEV = '<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';

  function toast(msg) {
    var old = $(".toast"); if (old) old.remove();
    var t = document.createElement("div");
    t.className = "toast"; t.setAttribute("role", "status");
    t.innerHTML = CHECK + "<span>" + esc(msg) + "</span>";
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
    var id = "mf-" + i, req = f.req ? " *" : "", ro = f.readonly ? " readonly" : "", v = esc(f.value || "");
    var ctl;
    if (f.type === "textarea") ctl = '<textarea class="text-input" id="' + id + '" name="' + f.k + '"' + ro + ">" + v + "</textarea>";
    else if (f.type === "select") {
      ctl = '<div class="select"><select id="' + id + '" name="' + f.k + '">' + f.options.map(function (o) {
        return "<option" + (o === f.value ? " selected" : "") + ">" + esc(o) + "</option>";
      }).join("") + "</select>" + CHEV + "</div>";
    } else ctl = '<input class="text-input" id="' + id + '" name="' + f.k + '" type="' + (f.type || "text") + '" value="' + v + '"' + ro + ">";
    return '<label class="field" data-k="' + f.k + '"><span>' + esc(f.label) + req + "</span>" + ctl + '<em class="err">' + (f.type === "email" ? "Enter a valid email address." : "This field is required.") + "</em></label>";
  }

  /* opts: title, sub, fields[], submit, cancel, danger, onSubmit(values) */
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
        var bad = (f.req && !v) || (f.type === "email" && v && !/^\S+@\S+\.\S+$/.test(v));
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
      sub: "Are you sure you want to delete this " + noun + " (" + label + ")? This cannot be undone.",
      onSubmit: onYes
    });
  }

  /* ---------- list pages ---------- */
  var EDIT_SUB = "Review and update the record. Save returns to the directory.";
  var CFG = {
    categories: {
      noun: "category", save: "Save category",
      fields: [{ k: "name", label: "Category name", req: 1 }, { k: "description", label: "Description", type: "textarea" }],
      sample: { name: "Computer peripherals", description: "Input devices and desktop accessories" },
      addSub: "Create a category for grouping products. Prefilled example for the click-through prototype.",
      cols: { name: 0, description: 1 },
      row: function (v) { return [v.name, v.description, "0", '<a class="row-action" href="#" data-act="edit">Edit</a> <button class="row-action danger" type="button" data-act="delete">Delete</button>']; },
      added: function (v) { return "Category “" + v.name + "” added."; },
      updated: function (v) { return "Category “" + v.name + "” updated."; }
    },
    customers: {
      noun: "customer", save: "Save customer",
      fields: [{ k: "name", label: "Customer name", req: 1 }, { k: "email", label: "Email address", type: "email" }, { k: "phone", label: "Phone" }],
      sample: { name: "Sona Petrosyan", email: "sona@example.am", phone: "+374 91 555 105" },
      addSub: "Create a new customer record. Prefilled example for the click-through prototype.",
      cols: { name: 0, email: 1, phone: 2 },
      row: function (v) { return [v.name, v.email, v.phone, "$0.00", '<button class="row-action view" type="button" data-act="edit">Edit</button>']; },
      added: function (v) { return "Customer “" + v.name + "” added."; },
      updated: function (v) { return "Customer “" + v.name + "” updated."; }
    },
    vendors: {
      noun: "vendor", save: "Save vendor",
      fields: [{ k: "name", label: "Vendor name", req: 1 }, { k: "contact", label: "Contact person" }, { k: "email", label: "Email address", req: 1, type: "email" }, { k: "phone", label: "Phone" }],
      sample: { name: "Nova Logistics", contact: "Karen Harutyunyan", email: "orders@novalogistics.am", phone: "+374 77 555 021" },
      addSub: "Create a new vendor record. Prefilled example for the click-through prototype.",
      cols: { name: 0, contact: 1, email: 2, phone: 3 },
      row: function (v) { return [v.name, v.contact, v.email, v.phone, "Active", '<button class="row-action view" type="button" data-act="edit">Edit</button>']; },
      added: function (v) { return "Vendor “" + v.name + "” added."; },
      updated: function (v) { return "Vendor “" + v.name + "” updated."; }
    },
    warehouses: {
      noun: "warehouse", save: "Save warehouse",
      fields: [{ k: "name", label: "Warehouse name", req: 1 }, { k: "code", label: "Code", req: 1 }, { k: "location", label: "Location", req: 1 }, { k: "manager", label: "Manager", req: 1 }],
      sample: { name: "East warehouse", code: "WH-004", location: "Vanadzor · East district", manager: "Narek Sargsyan" },
      addSub: "Create a new warehouse record. Prefilled example for the click-through prototype.",
      cols: { name: 0, code: 1, location: 2, manager: 3 },
      row: function (v) { return [v.name, v.code, v.location, v.manager, "Active", '<a class="wh-btn" href="inventory.html">Inventory</a><a class="wh-btn edit" href="#" data-act="edit">Edit</a>']; },
      rowClass: "row-btns",
      added: function (v) { return "Warehouse “" + v.name + "” added."; },
      updated: function (v) { return "Warehouse “" + v.name + "” updated."; }
    }
  };

  function tbody() { return $("table tbody"); }
  function cellsOf(tr) { return $$("td", tr); }
  function buildRow(cfg, v) {
    var tr = document.createElement("tr"), cells = cfg.row(v);
    tr.innerHTML = cells.map(function (c, i) {
      var last = i === cells.length - 1, isAct = last && /<(a|button) /.test(c);
      var cls = isAct && cfg.rowClass ? ' class="' + cfg.rowClass + '"' : "";
      return "<td" + cls + ">" + (isAct ? c : esc(c)) + "</td>";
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

  function initList() {
    var cfg = CFG[page];
    if (cfg) {
      document.addEventListener("click", function (e) {
        var add = e.target.closest(".page-heading .neo-action, .panel-heading .actions .neo-action");
        if (add) {
          e.preventDefault();
          openDialog({
            title: "Add " + cfg.noun, sub: cfg.addSub, fields: withValues(cfg.fields, cfg.sample), submit: cfg.save,
            onSubmit: function (v) {
              var tr = buildRow(cfg, v); tbody().appendChild(tr);
              setSub(cfg.added(v)); toast(cfg.added(v));
              tr.scrollIntoView({ block: "nearest", behavior: "smooth" });
            }
          });
          return;
        }
        var act = e.target.closest('[data-act], .row-action, .wh-btn.edit');
        if (!act) return;
        var tr = act.closest("tr"); if (!tr || !tbody() || !tbody().contains(tr)) return;
        var kind = act.getAttribute("data-act") || (/edit/i.test(act.className + act.textContent) ? "edit" : "");
        if (act.matches("a.wh-btn:not(.edit)")) return;
        if (kind === "edit") {
          e.preventDefault();
          openDialog({
            title: "Edit " + cfg.noun, sub: EDIT_SUB, fields: withValues(cfg.fields, rowValues(cfg, tr)), submit: "Save changes",
            onSubmit: function (v) {
              var c = cellsOf(tr); Object.keys(cfg.cols).forEach(function (k) { c[cfg.cols[k]].textContent = v[k]; });
              tr.classList.remove("flash-row"); void tr.offsetWidth; tr.classList.add("flash-row");
              setSub(cfg.updated(v)); toast(cfg.updated(v));
            }
          });
        } else if (kind === "delete") {
          e.preventDefault();
          var name = cellsOf(tr)[0].textContent.trim();
          confirmDelete(cfg.noun, name, function () { tr.remove(); var m = "Category “" + name + "” deleted."; setSub(m); toast(m); });
        }
      });
    }
  }

  /* purchases */
  var ITEMS = { "PO-00912": "20 USB-C Hubs × $49.00", "PO-00911": "50 Packing tape rolls × $47.00", "PO-00910": "16 Desk lamps × $200.00", "PO-00909": "34 Wireless keyboards × $130.00" };
  function initPurchases() {
    var statusCell = function (tr) { return cellsOf(tr)[5]; };
    document.addEventListener("click", function (e) {
      var add = e.target.closest(".page-heading .neo-action");
      if (add) {
        e.preventDefault();
        var vendors = $$("table tbody tr").map(function (r) { return cellsOf(r)[2].textContent.trim(); }).filter(function (x, i, a) { return a.indexOf(x) === i; });
        var whs = $$("table tbody tr").map(function (r) { return cellsOf(r)[3].textContent.trim(); }).filter(function (x, i, a) { return a.indexOf(x) === i; });
        openDialog({
          title: "Add purchase", sub: "Save a vendor purchase as a draft. No inventory is changed until the goods are received.", submit: "Save purchase",
          fields: [
            { k: "vendor", label: "Vendor", req: 1, type: "select", options: vendors, value: "Tech Supply Co." },
            { k: "warehouse", label: "Warehouse", req: 1, type: "select", options: whs, value: "Main warehouse" },
            { k: "product", label: "Product", req: 1, value: "USB-C Hub · PR-00118" },
            { k: "qty", label: "Quantity × unit cost", value: "20 × $49.00 = $980.00" },
            { k: "status", label: "Purchase status", type: "select", options: ["Draft", "Received", "In transit"], value: "Draft" }
          ],
          onSubmit: function (v) {
            var max = 0; $$("table tbody tr").forEach(function (r) { var n = parseInt(cellsOf(r)[0].textContent.replace(/\D/g, ""), 10); if (n > max) max = n; });
            var id = "PO-" + String(max + 1).padStart(5, "0");
            var m = v.qty.match(/=\s*(\$[\d,.]+)/), total = m ? m[1] : "$0.00";
            var tr = document.createElement("tr"); tr.className = "flash-row";
            tr.innerHTML = [id, today(), v.vendor, v.warehouse, total, v.status].map(function (c) { return "<td>" + esc(c) + "</td>"; }).join("") +
              '<td class="po-actions"><button class="row-action view" type="button">View</button><a class="del" href="#">Delete</a></td>';
            ITEMS[id] = v.qty.split("=")[0].trim().replace(/^(\d+)\s*×/, "$1 " + v.product.split("·")[0].trim() + " ×");
            tbody().appendChild(tr);
            var msg = (v.status === "Draft" ? "Draft " : "Purchase ") + id + " saved. Inventory changes only when goods are received.";
            setSub(msg); toast(msg);
          }
        });
        return;
      }
      var view = e.target.closest(".row-action.view");
      if (view && tbody().contains(view)) {
        e.preventDefault();
        var tr = view.closest("tr"), c = cellsOf(tr), id = c[0].textContent.trim(), st = c[5].textContent.trim();
        openDialog({
          title: "Purchase details", sub: "Goods bought from a vendor. Purchase cost is recorded independently of the selling price.", cancel: "Close",
          fields: [
            { k: "a", label: "Vendor / warehouse", readonly: 1, value: c[2].textContent.trim() + " / " + c[3].textContent.trim() },
            { k: "b", label: "Items", readonly: 1, value: ITEMS[id] || "Items recorded on " + id },
            { k: "c", label: "Purchase total", readonly: 1, value: c[4].textContent.trim() },
            { k: "d", label: "Receiving status", readonly: 1, value: st + (st === "Received" ? " · " + c[1].textContent.trim() : "") }
          ]
        });
        return;
      }
      var del = e.target.closest("a.del");
      if (del) {
        e.preventDefault();
        var tr2 = del.closest("tr"), id2 = cellsOf(tr2)[0].textContent.trim();
        confirmDelete("purchase", id2, function () { tr2.remove(); var m = "Purchase " + id2 + " deleted."; setSub(m); toast(m); });
      }
    });
  }

  /* products + sales */
  function productParams(tr) {
    var c = cellsOf(tr);
    return "name=" + encodeURIComponent(c[0].textContent.trim()) + "&category=" + encodeURIComponent(c[1].textContent.trim()) +
      "&qty=" + encodeURIComponent(c[2].textContent.trim()) + "&price=" + encodeURIComponent(c[3].textContent.replace("$", "").trim()) +
      "&supplier=" + encodeURIComponent(c[4].textContent.trim());
  }
  function stockStatus(q) {
    q = parseInt(q, 10) || 0;
    return q === 0 ? '<span class="status unpaid">Out of stock</span>' : q <= 10 ? '<span class="status partial">Low stock</span>' : '<span class="status paid">In stock</span>';
  }
  function initProducts() {
    var f = flashGet();
    if (f && f.type === "product") {
      var v = f.v, tr;
      var html = "<td>" + esc(v.name) + "</td><td>" + esc(v.category) + "</td><td>" + esc(v.qty) + "</td><td>$" + esc(Number(v.price || 0).toFixed(2)) + "</td><td>" + esc(v.supplier) + "</td><td>" + stockStatus(v.qty) + '</td><td class="row-links"><a href="#" data-p="edit">Edit</a><a class="danger" href="#">Delete</a></td>';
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
        confirmDelete("product", name, function () { tr.remove(); var m = "Product “" + name + "” deleted."; setSub(m); toast(m); });
      } else location.href = go("edit-product") + "?" + productParams(tr);
    });
  }
  function initSales() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest(".row-links a"); if (!a) return;
      var tr = a.closest("tr"), c = cellsOf(tr); e.preventDefault();
      if (a.classList.contains("danger")) {
        var id = c[0].textContent.trim();
        confirmDelete("sale", id, function () { tr.remove(); var m = "Sale " + id + " deleted."; setSub(m); toast(m); });
      } else {
        location.href = go("sale-details") + "?id=" + encodeURIComponent(c[0].textContent.trim()) + "&date=" + encodeURIComponent(c[1].textContent.trim()) +
          "&product=" + encodeURIComponent(c[2].textContent.trim()) + "&qty=" + encodeURIComponent(c[3].textContent.trim()) +
          "&total=" + encodeURIComponent(c[4].textContent.replace(/[$,]/g, "").trim()) + "&customer=" + encodeURIComponent(c[5].textContent.trim());
      }
    });
  }

  /* users: edit dialog (capture so it wins over the inline editor) */
  function initUsers() {
    document.addEventListener("click", function (e) {
      var b = e.target.closest("table .adjust-link"); if (!b || !/edit/i.test(b.textContent)) return;
      e.stopPropagation(); e.preventDefault();
      var tr = b.closest("tr"), c = cellsOf(tr);
      openDialog({
        title: "Edit user", sub: "Update account details, role and status.", submit: "Save changes",
        fields: [
          { k: "name", label: "Full name", req: 1, value: c[0].textContent.trim() },
          { k: "email", label: "Email address", req: 1, type: "email", value: c[1].textContent.trim() },
          { k: "role", label: "Role", type: "select", options: ["Manager", "Warehouse Worker"], value: c[2].textContent.trim() },
          { k: "status", label: "Status", type: "select", options: ["Active", "Inactive"], value: c[3].textContent.trim() }
        ],
        onSubmit: function (v) {
          c[0].textContent = v.name; c[1].textContent = v.email; c[2].textContent = v.role;
          c[3].innerHTML = '<span class="status ' + (v.status === "Active" ? "paid" : "unpaid") + '">' + esc(v.status) + "</span>";
          tr.classList.add("flash-row"); setSub("User “" + v.name + "” updated."); toast("User “" + v.name + "” updated.");
        }
      });
    }, true);
  }

  /* ---------- product form pages ---------- */
  function initProductForm() {
    var q = new URLSearchParams(location.search), edit = page === "edit-product";
    var form = $("#product-form"); if (!form) return;
    if (edit) {
      ["name", "category", "supplier", "price", "qty"].forEach(function (k) {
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
      flashSet({ type: "product", old: edit ? q.get("name") : null, v: v, msg: edit ? "Product “" + v.name + "” updated." : "Product “" + v.name + "” added." });
      location.href = go("products");
    });
  }

  /* ---------- sale details ---------- */
  function money(n) { return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function initSale() {
    var q = new URLSearchParams(location.search);
    var id = q.get("id") || "SL-10481", customer = q.get("customer") || "Anna Poghosyan", date = q.get("date") || "21 Sep 2026";
    var product = q.get("product") || "Wireless Keyboard", qty = parseInt(q.get("qty"), 10) || 2, total = parseFloat(q.get("total")) || 249.5;
    var paid = Math.min(100, Math.round(total / 2)), pays = [];
    if (paid > 0) { var p1 = Math.round(paid * 0.6); pays = [{ d: "21 Sep, 09:18", r: "PAY-20841", m: "Cash", a: p1 }, { d: "21 Sep, 11:05", r: "PAY-20845", m: "Bank transfer", a: paid - p1 }]; }
    function set(id2, v) { var el = $("#" + id2); if (el) el.textContent = v; }
    set("sd-title", "Sale " + id); set("sd-sub", customer + " · " + date + ", 09:18");
    set("sd-customer", customer); set("sd-reg", "Mane Papyan");
    set("sd-product", product); set("sd-qty", qty); set("sd-unit", money(total / qty)); set("sd-line", money(total)); set("sd-total", money(total)); set("pay-total", money(total));
    function render() {
      var paidNow = pays.reduce(function (s, p) { return s + p.a; }, 0), pending = Math.max(0, total - paidNow);
      set("pay-paid", money(paidNow)); set("pay-pending", money(pending));
      var st = $("#sd-status"); st.textContent = pending === 0 ? "Paid" : paidNow > 0 ? "Partially Paid" : "Unpaid";
      st.className = "status " + (pending === 0 ? "paid" : paidNow > 0 ? "partial" : "unpaid");
      set("pay-count", pays.length + " recorded payment" + (pays.length === 1 ? "" : "s") + " · " + money(paidNow) + " collected to date");
      $("#pay-body").innerHTML = pays.map(function (p) { return "<tr><td>" + esc(p.d) + "</td><td>" + esc(p.r) + "</td><td>" + esc(p.m) + "</td><td>" + money(p.a) + "</td><td>Mane Papyan</td></tr>"; }).join("") || '<tr><td colspan="5">No payments recorded yet.</td></tr>';
      var amt = $("#pay-amount"); amt.value = pending.toFixed(2); amt.disabled = pending === 0;
      $("#pay-submit").disabled = pending === 0;
      upd();
    }
    function upd() {
      var paidNow = pays.reduce(function (s, p) { return s + p.a; }, 0), pending = Math.max(0, total - paidNow), a = parseFloat($("#pay-amount").value) || 0;
      var newPaid = paidNow + a, left = Math.max(0, total - newPaid);
      $("#pay-after").textContent = "Amount paid: " + money(newPaid) + " · Balance: " + money(left) + ". The sale will be marked " + (left === 0 ? "Paid" : "Partially Paid") + " after you save this payment.";
    }
    $("#pay-amount").addEventListener("input", upd);
    $("#pay-cancel").addEventListener("click", function () { location.href = go("sales"); });
    $$("[data-back]").forEach(function (b) { b.addEventListener("click", function (e) { e.preventDefault(); location.href = go("sales"); }); });
    $("#pay-invoice").addEventListener("click", function () { toast("Invoice for " + id + " is ready (prototype)."); });
    $("#pay-submit").addEventListener("click", function () {
      var paidNow = pays.reduce(function (s, p) { return s + p.a; }, 0), pending = total - paidNow;
      var a = parseFloat($("#pay-amount").value), wrap = $("#pay-amount").closest(".field");
      var bad = !(a > 0) || a > pending + 0.001; wrap.classList.toggle("invalid", bad);
      if (bad) { $("#pay-amount").focus(); return; }
      pays.push({ d: "21 Sep, " + new Date().toTimeString().slice(0, 5), r: "PAY-" + (20846 + pays.length), m: $("#pay-method").value, a: a });
      render(); toast("Payment of " + money(a) + " recorded.");
    });
    render();
  }

  /* ---------- auth ---------- */
  function validateAuth(form) {
    var ok = true;
    $$("[data-req]", form).forEach(function (el) {
      var v = el.value.trim(), bad = !v;
      if (el.type === "email" && v) bad = !/^\S+@\S+\.\S+$/.test(v);
      if (el.dataset.req === "pass" && v) bad = v.length < 6;
      el.closest(".field").classList.toggle("invalid", bad); if (bad) ok = false;
    });
    var a = $("[name=password]", form), b = $("[name=confirm]", form);
    if (a && b && a.value !== b.value) { b.closest(".field").classList.add("invalid"); $("em", b.closest(".field")).textContent = "Passwords do not match."; ok = false; }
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

  /* ---------- role-based access ---------- */
  function initRole() {
    var role = store("neo-role");
    var sub = { owner: "Business owner", manager: "Manager", worker: "Warehouse Worker" };
    var prof = $(".profile");
    if (role && prof) {
      var small = $("small", prof); if (small) small.textContent = sub[role] || small.textContent;
      if (role === "worker") { var av = $(".avatar", prof); if (av) av.textContent = "AK"; var nameNode = prof.querySelector("span:last-child"); if (nameNode && nameNode.firstChild) nameNode.firstChild.nodeValue = "Aram Karapetyan"; }
    }
    $$(".logout").forEach(function (a) { a.setAttribute("href", go("login")); a.addEventListener("click", function () { store("neo-role", null); }); });
    if (role !== "worker") return;
    if (page !== "inventory") { location.replace(go("inventory")); return; }
    $$(".neo-nav a").forEach(function (a) { if (!/inventory\.html/.test(a.getAttribute("href"))) a.style.display = "none"; });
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
    if (page === "users") initUsers();
    if (page === "add-product" || page === "edit-product") initProductForm();
    if (page === "sale-details") initSale();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
