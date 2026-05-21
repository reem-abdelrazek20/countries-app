export default function Header({clichDart,isDark }) {

  return (
    <header className="flex items-center justify-between px-6 py-4  shadow-md" style={
          {   backgroundColor: "var(--Background)",color:"var(--Text)"}
      }>
      
      {/* Title */}
      <h1 className="text-lg sm:text-xl font-bold">
        Where in the world?
      </h1>

      {/* Dark Mode Button */}
      <button
      onClick={clichDart}
       className="flex items-center gap-2 text-sm font-medium ">
        
        <i
          className={
            isDark
              ? "fa-regular fa-sun"
              : "fa-solid fa-moon"
          }
        ></i>

        {isDark ? "Light Mode" : "Dark Mode"}

      </button>

    </header>
  );
}