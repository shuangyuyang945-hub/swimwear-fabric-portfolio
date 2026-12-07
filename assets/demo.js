(() => {
    const sample = new URLSearchParams(location.search).get("sample");
    if (sample === "NS-02" || sample === "NS-03") {
        const variant = document.getElementById(sample);
        const visible = document.querySelector("main");
        if (variant instanceof HTMLTemplateElement && visible) {
            visible.replaceWith(variant.content.cloneNode(true));
        }
    }
    const select = document.getElementById("demo-sample");
    if (!select) return;
    if ([...select.options].some(option => option.value === sample)) select.value = sample;
    document.getElementById("demo-review").addEventListener("click", () => {
        const choice = select.selectedOptions[0]?.textContent.trim() || "No sample selected";
        const garment = document.getElementById("demo-garment").value.trim();
        const fabric = document.getElementById("demo-fabric").value.trim();
        const yardage = document.getElementById("demo-yardage").value;
        document.getElementById("demo-summary").textContent = [
            select.value ? choice : "No sample selected",
            garment && "Garment: " + garment,
            fabric && "Fabric: " + fabric,
            yardage && "Estimated yards: " + yardage,
            "Demo complete. No request was sent."
        ].filter(Boolean).join(". ");
    });
})();
