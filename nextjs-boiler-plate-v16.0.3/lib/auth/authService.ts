import { z } from "zod";

import {
	clearAccessToken,
	clearRefreshToken,
	getAccessToken,
	refreshAccessTokenSilently,
	setAccessToken,
	setRefreshToken,
} from "./tokenStorage";

const UserSchema = z.object({
	id: z.union([
		z.string(),
		z.number(),
	]).transform(String),

	email: z
		.string()
		.email()
		.optional(),

	name: z
		.string()
		.optional(),

	role: z
		.enum([
			"employee",
			"manager",
			"hr",
			"admin",
		])
		.optional(),

	department: z
		.string()
		.optional(),

	designation: z
		.string()
		.optional(),

	salary: z
		.number()
		.optional(),
});

const LoginResponseSchema =
	z.object({
		accessToken:
			z.string(),

		refreshToken:
			z
				.string()
				.optional(),

		user:
			UserSchema.optional(),
	});

export type LoginResponse =
	z.infer<
		typeof LoginResponseSchema
	>;

const BASE_URL =
	process.env
		.NEXT_PUBLIC_API_BASE_URL;

if (!BASE_URL) {
	throw new Error(
		"NEXT_PUBLIC_API_BASE_URL is not set"
	);
}

export async function loginWithPassword(
	email: string,
	password: string
): Promise<LoginResponse> {
	const GRAPHQL_URL = "/graphql";

	const response =
		await fetch(
			GRAPHQL_URL!,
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
							query: `mutation Login($email: String!, $password: String!) {
								loginUser(request: { requestParam: { email: $email, password: $password } }) {
									success
									message
									data {
										token
										user {
											id
											email
											name
											role
											department
											designation
										}
									}
								}
							}`,
							variables: {
								email,
								password,
							}
						}
					),
			}
		);

	if (
		!response.ok
	) {
		throw new Error(
			await safeErrorMessage(
				response
			)
		);
	}

	const responseJson = await response.json();
	const gqlData = responseJson.data.loginUser;

	if (!gqlData.success) {
		throw new Error(gqlData.message || "Login failed");
	}

	const parsed =
		LoginResponseSchema.parse(
			{
				accessToken: gqlData.data.token,
				user: gqlData.data.user
			}
		);

	setAccessToken(
		parsed.accessToken
	);

	if (
		parsed.refreshToken
	) {
		setRefreshToken(
			parsed.refreshToken
		);
	}

	return parsed;
}

export async function logout() {
	clearAccessToken();

	clearRefreshToken();
}

export async function fetchWithAuth(
	input:
		| RequestInfo
		| URL,

	init?: RequestInit,

	retryOn401 = true
) {
	const request =
		async () => {
			const token =
				getAccessToken();

			const headers =
				new Headers(
					init?.headers
				);

			if (
				token
			) {
				headers.set(
					"Authorization",
					`Bearer ${token}`
				);
			}

			return fetch(
				input,
				{
					...init,

					headers,

					credentials:
						"include",
				}
			);
		};

	let response =
		await request();

	if (
		response.status ===
			401 &&
		retryOn401
	) {
		const token =
			await refreshAccessTokenSilently();

		if (
			token
		) {
			response =
				await request();
		}
	}

	return response;
}

async function safeErrorMessage(
	res: Response
) {
	try {
		const data =
			await res.json();

		return (
			data?.message ||
			`Request failed (${res.status})`
		);
	} catch {
		return `Request failed (${res.status})`;
	}
}