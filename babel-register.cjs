require("@babel/register")({
  presets: ["@babel/preset-react"],
  extensions: [".js", ".jsx"],
  ignore: [/node_modules/],
});