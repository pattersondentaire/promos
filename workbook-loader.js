(() => {
    const status = document.getElementById("workbook-status");
    const tabs = document.getElementById("workbook-tabs");
    const panels = document.getElementById("workbook-panels");

    function makeSheet(name, index, sheet) {
        const tab = document.createElement("a");
        tab.href = "#feuille-" + index;
        tab.dataset.sheet = String(index);
        tab.textContent = name;
        tabs.append(tab);

        const panel = document.createElement("section");
        panel.id = "feuille-" + index;
        panel.className = "sheet-panel";
        const title = document.createElement("h2");
        title.textContent = name;
        panel.append(title);
        panels.append(panel);

        const options = {header: 1, defval: "", blankrows: true};
        const formatted = XLSX.utils.sheet_to_json(sheet, {...options, raw: false});
        const raw = XLSX.utils.sheet_to_json(sheet, {...options, raw: true});
        if (!formatted.length) {
            const empty = document.createElement("p");
            empty.textContent = "Feuille vide.";
            panel.append(empty);
            return;
        }
        const width = formatted.reduce((max, row) => Math.max(max, row.length), 0);
        const scroll = document.createElement("div");
        scroll.className = "sheet-scroll";
        scroll.tabIndex = 0;
        scroll.setAttribute("role", "region");
        scroll.setAttribute("aria-label", "Tableau défilant : " + name);
        const table = document.createElement("table");
        table.className = "sheet-table";
        const head = table.createTHead().insertRow();
        for (let c = 0; c < width; c++) {
            const cell = document.createElement("th");
            cell.scope = "col";
            cell.textContent = String(formatted[0][c] ?? "") || "Colonne " + (c + 1);
            head.append(cell);
        }
        const body = table.createTBody();
        for (let r = 1; r < formatted.length; r++) {
            if (formatted[r].every(value => value === "" || value == null)) continue;
            const row = body.insertRow();
            for (let c = 0; c < width; c++) {
                const cell = row.insertCell();
                cell.textContent = String(formatted[r][c] ?? "");
                if (typeof raw[r]?.[c] === "number") cell.dataset.number = String(raw[r][c]);
            }
        }
        scroll.append(table);
        panel.append(scroll);
    }

    async function loadWorkbook() {
        try {
            if (typeof XLSX === "undefined") throw new Error("Bibliothèque indisponible");
            const response = await fetch("assets/excel.xlsx", {cache: "no-cache"});
            if (!response.ok) throw new Error("HTTP " + response.status);
            const workbook = XLSX.read(await response.arrayBuffer(), {type: "array"});
            workbook.SheetNames.forEach((name, index) => makeSheet(name, index, workbook.Sheets[name]));
            if (!workbook.SheetNames.length) throw new Error("Classeur vide");
            initializeWorkbook();
            status.textContent = "Classeur chargé.";
        } catch (error) {
            tabs.replaceChildren();
            panels.replaceChildren();
            status.textContent = "Impossible de charger le classeur. Vérifiez que assets/excel.xlsx est présent et que le site est ouvert via GitHub Pages ou un serveur local.";
            console.error(error);
        }
    }

    loadWorkbook();
})();
