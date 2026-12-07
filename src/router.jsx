import { useEffect, useState } from "react";

// Router kecil tanpa library: cuma butuh "/" dan "/project/:slug".

export function navigate(to) {
  // simpan posisi scroll halaman sekarang, biar tombol Back browser balik ke tempat yang sama
  history.replaceState({ ...(history.state || {}), scrollY: window.scrollY }, "");
  history.pushState({}, "", to);
  window.dispatchEvent(new Event("locationchange"));
}

export function useLocation() {
  const read = () => ({ path: location.pathname, hash: location.hash, key: Math.random() });
  const [loc, setLoc] = useState(read);
  useEffect(() => {
    history.scrollRestoration = "manual";
    const on = () => setLoc(read());
    addEventListener("popstate", on);
    addEventListener("locationchange", on);
    return () => {
      removeEventListener("popstate", on);
      removeEventListener("locationchange", on);
    };
  }, []);
  return loc;
}

// <a> biasa yang pindah halaman tanpa reload (ctrl/cmd+klik tetap buka tab baru)
export function Link({ to, onClick, ...rest }) {
  return (
    <a
      href={to}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        navigate(to);
      }}
      {...rest}
    />
  );
}
