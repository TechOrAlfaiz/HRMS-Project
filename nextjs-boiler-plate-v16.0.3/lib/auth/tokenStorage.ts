import Cookies from "js-cookie";

const ACCESS_TOKEN_KEY =
	"access_token";

const REFRESH_TOKEN_KEY =
	"refresh_token";

const COOKIE_TOKEN_KEY =
	"auth_token";

let accessToken:
	| string
	| null =
	null;

export function getAccessToken():
	| string
	| null {
	if (
		typeof window ===
		"undefined"
	)
		return null;

	if (
		accessToken
	)
		return accessToken;

	const stored =
		localStorage.getItem(
			ACCESS_TOKEN_KEY
		);

	if (
		stored
	) {
		accessToken =
			stored;
	}

	return (
		accessToken
	);
}

export function setAccessToken(
	token: string
) {
	if (
		typeof window ===
		"undefined"
	)
		return;

	accessToken =
		token;

	localStorage.setItem(
		ACCESS_TOKEN_KEY,
		token
	);

	Cookies.set(
		COOKIE_TOKEN_KEY,
		token,
		{
			sameSite:
				"lax",

			secure:
				process
					.env
					.NODE_ENV ===
				"production",

			expires:
				1,
		}
	);
}

export function clearAccessToken() {
	if (
		typeof window ===
		"undefined"
	)
		return;

	accessToken =
		null;

	localStorage.removeItem(
		ACCESS_TOKEN_KEY
	);

	Cookies.remove(
		COOKIE_TOKEN_KEY
	);
}

export function getRefreshToken() {
	if (
		typeof window ===
		"undefined"
	)
		return null;

	return localStorage.getItem(
		REFRESH_TOKEN_KEY
	);
}

export function setRefreshToken(
	token: string
) {
	if (
		typeof window ===
		"undefined"
	)
		return;

	localStorage.setItem(
		REFRESH_TOKEN_KEY,
		token
	);
}

export function clearRefreshToken() {
	if (
		typeof window ===
		"undefined"
	)
		return;

	localStorage.removeItem(
		REFRESH_TOKEN_KEY
	);
}

export async function refreshAccessTokenSilently():
Promise<string | null> {
	if (
		typeof window ===
		"undefined"
	)
		return null;

	const base = "/api";

	const refresh =
		getRefreshToken();

	if (
		!base ||
		!refresh
	)
		return null;

	try {
		const res =
			await fetch(
				`${base.replace(/\/$/, "")}/auth/refresh`,
				{
					method:
						"POST",

					headers:
						{
							"Content-Type":
								"application/json",
						},

					credentials:
						"include",

					body:
						JSON.stringify(
							{
								refreshToken:
									refresh,
							}
						),
				}
			);

		if (
			!res.ok
		) {
			clearAccessToken();

			clearRefreshToken();

			return null;
		}

		const data =
			await res.json();

		if (
			data?.accessToken
		) {
			setAccessToken(
				data.accessToken
			);
		}

		if (
			data?.refreshToken
		) {
			setRefreshToken(
				data.refreshToken
			);
		}

		return (
			data
				?.accessToken ??
			null
		);
	} catch {
		return null;
	}
}