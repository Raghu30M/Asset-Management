document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("sidebarToggle");
    const close = document.getElementById("closeSidebar");
    const sidebar = document.getElementById("sidebarColumn");
    const backdrop = document.getElementById("sidebarBackdrop");

    if (!toggle || !sidebar) return;

    const desktop = () => window.innerWidth >= 768;

    const saveDesktopState = () => {
        localStorage.setItem(
            "sidebarCollapsed",
            sidebar.classList.contains("sidebar-hidden")
        );
    };

    const loadDesktopState = () => {
        if (!desktop()) return;
        const collapsed = localStorage.getItem("sidebarCollapsed") === "true";

        if (collapsed) {
            sidebar.classList.add("sidebar-hidden");
        }
    };

    loadDesktopState();

    toggle.addEventListener("click", () => {
        if (desktop()) {
            sidebar.classList.toggle("sidebar-hidden");
            saveDesktopState();
            return;
        }

        sidebar.classList.remove("sidebar-hidden");
        sidebar.classList.add("sidebar-mobile");
        backdrop.classList.remove("d-none");
    });

    function closeMobileSidebar() {
        sidebar.classList.remove("sidebar-mobile");
        sidebar.classList.add("sidebar-hidden");
        backdrop.classList.add("d-none");
    }

    close?.addEventListener("click", closeMobileSidebar);
    backdrop.addEventListener("click", closeMobileSidebar);

    window.addEventListener("resize", () => {
        if (desktop()) {
            backdrop.classList.add("d-none");
            sidebar.classList.remove("sidebar-mobile");
            loadDesktopState();
        } else {
            sidebar.classList.add("sidebar-hidden");
        }
    });
});
