import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: {
    colors: { brand: { 50:"#effcf5",100:"#d9f8e6",200:"#b7efcf",300:"#83e0ac",400:"#49ca83",500:"#20ad65",600:"#138b50",700:"#117044",800:"#125939",900:"#104a32" } },
    boxShadow: { soft:"0 12px 35px rgba(20, 57, 39, .07)" }
  }},
  plugins: []
};
export default config;
