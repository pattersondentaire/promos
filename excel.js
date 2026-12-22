function initializeWorkbook() {
    const links = [...document.querySelectorAll("[data-sheet]")];
    const panels = [...document.querySelectorAll(".sheet-panel")];

    function showSheet() {
        const selected = panels.find(panel => "#" + panel.id === location.hash) || panels[0];
        panels.forEach(panel => {
            panel.hidden = panel !== selected;
        });
        links.forEach(link => {
            if (link.getAttribute("href") === "#" + selected.id) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
        });
    }

    if (panels.length) {
        window.addEventListener("hashchange", showSheet);
        showSheet();
    }

    const collator = new Intl.Collator("fr-CA", {numeric: true, sensitivity: "base"});
    const numberPattern = /^-?(?:0|[1-9]\d*)(?:[.,]\d+)?$/;

    function compareValues(a, b) {
        if (numberPattern.test(a) && numberPattern.test(b)) {
            return Number(a.replace(",", ".")) - Number(b.replace(",", "."));
        }
        return collator.compare(a, b);
    }

    document.querySelectorAll(".sheet-table").forEach(table => {
        const body = table.tBodies[0];
        if (!body || !table.tHead) return;
        const originalRows = [...body.rows];
        const originalOrder = new Map(originalRows.map((row, index) => [row, index]));
        const headers = [...table.tHead.rows[0].cells];
        const controls = document.createElement("div");
        controls.className = "sort-controls";
        const reset = document.createElement("button");
        reset.type = "button";
        reset.textContent = "Ordre initial";
        reset.disabled = true;
        const status = document.createElement("span");
        status.setAttribute("role", "status");
        status.setAttribute("aria-live", "polite");
        status.textContent = "Cliquez sur un en-tête pour trier.";
        const clearFilters = document.createElement("button");
        clearFilters.type = "button";
        clearFilters.textContent = "Effacer les filtres";
        clearFilters.disabled = true;
        const count = document.createElement("span");
        count.setAttribute("role", "status");
        count.setAttribute("aria-live", "polite");
        controls.append(reset, clearFilters, status, count);
        table.closest(".sheet-scroll").before(controls);

        const filterRow = document.createElement("tr");
        filterRow.className = "filter-row";
        const inputs = headers.map(header => {
            const label = header.textContent.trim();
            const cell = document.createElement("td");
            const input = document.createElement("input");
            input.type = "search";
            input.placeholder = "Filtrer…";
            input.setAttribute("aria-label", "Filtrer la colonne " + label);
            cell.append(input);
            filterRow.append(cell);
            return input;
        });
        table.tHead.append(filterRow);

        function normalize(value) {
            return value.toLocaleLowerCase("fr-CA").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
        }

        function applyFilters() {
            const terms = inputs.map(input => normalize(input.value));
            let visible = 0;
            originalRows.forEach(row => {
                const matches = terms.every((term, column) =>
                    !term || normalize(row.cells[column]?.textContent || "").includes(term)
                );
                row.hidden = !matches;
                if (matches) visible++;
            });
            clearFilters.disabled = !terms.some(Boolean);
            count.textContent = visible + " ligne(s) sur " + originalRows.length;
        }

        inputs.forEach(input => input.addEventListener("input", applyFilters));
        clearFilters.addEventListener("click", () => {
            inputs.forEach(input => {
                input.value = "";
            });
            applyFilters();
        });
        applyFilters();

        let sortedColumn = -1;
        let ascending = true;

        function displayRows(rows) {
            const fragment = document.createDocumentFragment();
            rows.forEach(row => fragment.appendChild(row));
            body.appendChild(fragment);
        }

        function clearHeaders() {
            headers.forEach(header => header.removeAttribute("aria-sort"));
        }

        headers.forEach((header, column) => {
            const label = header.textContent.trim();
            const button = document.createElement("button");
            button.type = "button";
            button.className = "sort-column";
            button.textContent = label;
            button.title = "Trier selon cette colonne";
            header.replaceChildren(button);
            button.addEventListener("click", () => {
                ascending = sortedColumn === column ? !ascending : true;
                sortedColumn = column;
                const rows = [...originalRows].sort((rowA, rowB) => {
                    const a = rowA.cells[column]?.textContent.trim() || "";
                    const b = rowB.cells[column]?.textContent.trim() || "";
                    if (!a && b) return 1;
                    if (a && !b) return -1;
                    const cellA = rowA.cells[column];
                    const cellB = rowB.cells[column];
                    const numericA = cellA?.dataset.number;
                    const numericB = cellB?.dataset.number;
                    const base = numericA !== undefined && numericB !== undefined
                        ? Number(numericA) - Number(numericB) : compareValues(a, b);
                    const comparison = base * (ascending ? 1 : -1);
                    return comparison || originalOrder.get(rowA) - originalOrder.get(rowB);
                });
                displayRows(rows);
                clearHeaders();
                header.setAttribute("aria-sort", ascending ? "ascending" : "descending");
                status.textContent = label + " : ordre " + (ascending ? "croissant." : "décroissant.");
                reset.disabled = false;
            });
        });
        reset.addEventListener("click", () => {
            displayRows(originalRows);
            clearHeaders();
            sortedColumn = -1;
            ascending = true;
            reset.disabled = true;
            status.textContent = "Ordre initial rétabli.";
        });
    });
}
