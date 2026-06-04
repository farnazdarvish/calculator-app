function Button({ label, onClick, variant = "num", wide }) {
    const base =
        "h-14 rounded-2xl text-lg font-semibold transition-all duration-200 active:scale-95 flex items-center justify-center";

    const styles = {
        num: `
      bg-[#111827]
      text-white
      shadow-[inset_0_1px_2px_rgba(255,255,255,0.05),0_8px_20px_rgba(0,0,0,0.6)]
      hover:shadow-[0_0_15px_rgba(255,255,255,0.05)]
    `,
        op: `
      bg-gradient-to-br from-pink-500 to-pink-400
      text-white
      shadow-[0_8px_20px_rgba(236,72,153,0.4)]
      hover:shadow-[0_0_20px_rgba(236,72,153,0.7)]
    `,
        util: `
      bg-gradient-to-br from-indigo-500 to-purple-500
      text-white
      shadow-[0_8px_20px_rgba(99,102,241,0.4)]
      hover:shadow-[0_0_20px_rgba(99,102,241,0.7)]
    `,
        equal: `
      bg-gradient-to-br from-cyan-400 to-teal-300
      text-black font-bold
      shadow-[0_8px_25px_rgba(34,211,238,0.5)]
      hover:shadow-[0_0_25px_rgba(34,211,238,0.9)]
    `,
    };

    return (

        <button
            onClick={() => onClick(label)}
            className={`
        ${base}
        ${styles[variant]}
        ${wide ? "col-span-2" : ""}
        
      `}
        >
            {label}
        </button>
    );
}

export default Button;