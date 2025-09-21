import vercelAdapter from "@sveltejs/adapter-vercel"
import { sveltePreprocess } from "svelte-preprocess"

const config = {
	preprocess: sveltePreprocess(),
	kit: {
		adapter: vercelAdapter(),
	},
}
export default config
