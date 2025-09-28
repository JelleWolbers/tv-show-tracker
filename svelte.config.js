import { sveltePreprocess } from "svelte-preprocess"
import vercelAdapter from "@sveltejs/adapter-vercel"

const config = {
	preprocess: sveltePreprocess(),
	kit: {
		adapter: vercelAdapter(),
	},
}
export default config
