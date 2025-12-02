import React, { useEffect, useState } from "react";

interface CounterDisplayProps {
    counterName : string,
    counterValue : number
}

export default function CounterDisplay({ counterName, counterValue }: CounterDisplayProps) {
    const [pulse, setPulse] = useState(false);

    useEffect(() => {
        // trigger a short pulse animation whenever the value changes
        setPulse(true);
        const t = setTimeout(() => setPulse(false), 300);
        return () => clearTimeout(t);
    }, [counterValue]);

    const container: React.CSSProperties = {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
        padding: "12px 18px",
        borderRadius: 12,
        background: "linear-gradient(135deg,#ffffffcc, #f0f7ffcc)",
        boxShadow: "0 6px 18px rgba(14,30,50,0.12), inset 0 1px 0 rgba(255,255,255,0.6)",
        minWidth: 140,
        userSelect: "none",
    };

    const nameStyle: React.CSSProperties = {
        fontSize: 13,
        color: "#244067",
        letterSpacing: 0.4,
        fontWeight: 600,
        textTransform: "uppercase",
    };

    const valueStyle: React.CSSProperties = {
        fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, 'Roboto Mono', monospace",
        fontSize: 34,
        fontWeight: 700,
        color: "#0b3b66",
        transition: "transform 180ms ease, color 220ms ease",
        transformOrigin: "center",
        padding: "4px 10px",
        borderRadius: 8,
        background: "linear-gradient(180deg, rgba(255,255,255,0.4), rgba(0,0,0,0.02))",
    };

    return (
        <div style={container} role="status" aria-live="polite" aria-atomic="true">
            <div style={nameStyle}>{counterName}</div>
            <div
                style={{
                    ...valueStyle,
                    transform: pulse ? "scale(1.08)" : "scale(1)",
                    color: pulse ? "#063a6b" : valueStyle.color,
                }}
            >
                {counterValue}
            </div>
        </div>
    );
}