const { compile } = require(process.env.LIB || 'tailwindcss')
const fs = require('node:fs')
const colors = 'bg-conic from-[#f00] via-[#0f0] to-[#00f]'
const angles = 'from-[90deg] via-[180deg] to-[270deg]'
const percentages = 'from-[25%] via-[50%] to-[75%]'

async function main() {
  const { build } = await compile('@tailwind utilities;')
  const css = build((colors + ' ' + angles + ' ' + percentages).split(' '))
  fs.writeFileSync('index.html', `<!doctype html>
<meta charset="utf-8">
<title>Conic gradient stop positions</title>
<style>
body { display: flex; gap: 24px; font: 16px sans-serif; background:white }
div { width: 200px; height: 200px; border: 1px solid #ddd }
${css}
</style>
<section>90deg / 180deg / 270deg<div class="${colors} ${angles}"></div></section>
<section>25% / 50% / 75%<div class="${colors} ${percentages}"></div></section>`)
}
main()
