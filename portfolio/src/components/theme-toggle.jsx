"use client";

import { useState, useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon, Monitor } from "lucide-react";

const choix = [
    { valeur: "light", label: "Clair", Icone: Sun },
    { valeur: "dark", label: "Sombre", Icone: Moon },
    { valeur: "system", label: "Système", Icone: Monitor },
];

export default function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Le thème choisi n'est connu que côté client : on affiche son icône après le montage.
    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const actuel = choix.find((c) => c.valeur === theme) ?? choix[2];
    const Icone = mounted ? actuel.Icone : Sun;

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="rond"
                aria-label="Changer le thème"
                aria-haspopup="menu"
                aria-expanded={isOpen}
            >
                <Icone aria-hidden="true" />
            </button>

            {isOpen && (
                <div className="theme-menu" role="menu">
                    {choix.map(({ valeur, label, Icone: I }) => (
                        <button
                            key={valeur}
                            type="button"
                            role="menuitemradio"
                            aria-checked={theme === valeur}
                            onClick={() => {
                                setTheme(valeur);
                                setIsOpen(false);
                            }}
                        >
                            <I className="w-4 h-4" aria-hidden="true" />
                            {label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
