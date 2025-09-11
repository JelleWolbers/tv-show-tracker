import { redirect } from "@sveltejs/kit"

export async function GET({ cookies }) {
	cookies.delete("trakt_token", { path: "/" })
	throw redirect(302, "/")
}
