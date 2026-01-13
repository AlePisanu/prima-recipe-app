type ChipProps = {
    label: string;
    variant?: "indigo" | "white" | "green" | "red";
}

export const Chip = ({ label, variant = "indigo" }: ChipProps) => {
    const baseStyles =
        "px-3 py-1 backdrop-blur text-[10px] font-bold uppercase rounded-full shadow-sm";

    const variants = {
        indigo: "bg-indigo-600 text-white",
        white: "bg-white/90",
        green: "bg-green-50 text-green-600",
        red: "bg-red-50 text-red-600",
    };

    const combinedClasses = `${baseStyles} ${variants[variant]}`;

    return (
        <span className={combinedClasses}>
            {label}
        </span>
    )
};