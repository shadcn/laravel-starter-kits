import { readFileSync } from "node:fs"
import { join } from "node:path"

const [kit, app] = process.argv.slice(2)
const registry = JSON.parse(readFileSync("registry.json", "utf8"))
const item = registry.items.find((item) => item.name === kit)
if (!item) throw new Error(`No registry item named ${kit}`)

const failures = []
for (const file of item.files) {
  const target = join(app, file.target.replace(/^~\//, ""))
  let installed
  try {
    installed = readFileSync(target)
  } catch {
    failures.push(`missing ${target}`)
    continue
  }
  if (!installed.equals(readFileSync(file.path))) failures.push(`differs ${target}`)
}

const pkg = JSON.parse(readFileSync(join(app, "package.json"), "utf8"))
const installed = { ...pkg.dependencies, ...pkg.devDependencies }
for (const dep of [...item.dependencies, ...item.devDependencies]) {
  const name = dep.slice(0, dep.lastIndexOf("@"))
  if (!installed[name]) failures.push(`missing dependency ${name}`)
}

if (failures.length) {
  console.error(failures.join("\n"))
  process.exit(1)
}
console.log(`${kit}: ${item.files.length} files match`)
