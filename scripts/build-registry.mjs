import { execFileSync } from "node:child_process"
import { writeFileSync } from "node:fs"

const kits = {
  "php-react": {
    title: "Laravel React Starter Kit",
    upstream: "laravel/react-starter-kit",
    commit: "5610461b527634fe68793ed6921b3473b38d9d5c",
  },
  "php-vue": {
    title: "Laravel Vue Starter Kit",
    upstream: "laravel/vue-starter-kit",
    commit: "5d9fba99a728cd681fbc5e3a268516a88a2d3f73",
  },
  "php-svelte": {
    title: "Laravel Svelte Starter Kit",
    upstream: "laravel/svelte-starter-kit",
    commit: "6fab118cea06ffcc24d8a6fcd1c666f69b148a99",
  },
  "rust-react": {
    title: "Laravel Rust App",
    upstream: "laravel/rust",
    commit: "46f28287150d7de2e8f39238d78473f697d6ed86",
  },
  "go-react": {
    title: "Laravel Go App",
    upstream: "laravel/go",
    commit: "c4f6c763d9d013675c29e98d889e62d1be1d26ab",
  },
}

const git = (...args) => execFileSync("git", args, { encoding: "utf8" })
const readJson = (spec) => JSON.parse(git("show", spec))

function fetchUpstream({ upstream, commit }) {
  try {
    execFileSync("git", ["cat-file", "-e", `${commit}^{commit}`], { stdio: "ignore" })
  } catch {
    git("fetch", "--quiet", "--depth=1", `https://github.com/${upstream}`, commit)
  }
}

function changed(before = {}, after = {}) {
  return Object.entries(after)
    .filter(([name, version]) => before[name] !== version)
    .map(([name, version]) => `${name}@${version}`)
}

const items = Object.entries(kits).map(([kit, kitInfo]) => {
  const { title, commit } = kitInfo
  fetchUpstream(kitInfo)
  const before = readJson(`${commit}:package.json`)
  const after = readJson(`HEAD:${kit}/package.json`)
  const files = git("diff", "--name-only", "--diff-filter=AM", commit, `HEAD:${kit}`)
    .split("\n")
    .filter((path) => path.startsWith("resources/") || path === "components.json")
  return {
    name: kit,
    type: "registry:item",
    title,
    description: `Builds the interface of the ${title} on UI SDK.`,
    dependencies: changed(before.dependencies, after.dependencies),
    devDependencies: changed(before.devDependencies, after.devDependencies),
    files: files.map((path) => ({
      path: `${kit}/${path}`,
      type: "registry:file",
      target: `~/${path}`,
    })),
  }
})

const registry = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "laravel-starter-kits",
  homepage: "https://github.com/shadcn/laravel-starter-kits",
  items,
}

writeFileSync("registry.json", `${JSON.stringify(registry, null, 2)}\n`)
for (const item of items) console.log(`${item.name}: ${item.files.length} files`)
