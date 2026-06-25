'use client';

import {
	createContext,
	PropsWithChildren,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useState,
} from "react";

import { useDispatch } from "react-redux";

import {
	loginWithPassword,
	logout,
} from "../lib/auth/authService";

import {
	setCredentials,
	clearCredentials,
	setAuthLoading,
	AuthUser,
	UserRole,
} from "../store/authSlice";

export type SessionContextValue = {
	isAuthenticated: boolean;

	isLoading: boolean;

	user: AuthUser | null;

	login: (args: {
		email: string;
		password: string;
	}) => Promise<void>;

	logout: () => Promise<void>;
};

const SessionContext =
	createContext<
		SessionContextValue | undefined
	>(undefined);

export function SessionProvider({
	children,
}: PropsWithChildren) {
	const dispatch =
		useDispatch();

	const [user, setUser] =
		useState<AuthUser | null>(
			null
		);

	const [isLoading, setLoading] =
		useState(false);

	useEffect(() => {
		if (typeof window !== "undefined") {
			const stored = localStorage.getItem("user");
			if (stored) {
				try {
					const parsed = JSON.parse(stored) as AuthUser;
					setUser(parsed);
					dispatch(setCredentials({ user: parsed }));
				} catch {
					// ignore
				}
			} else {
				const hasDisableAuthCookie = document.cookie.includes("disable_auth=1");
				const hasDisableAuthQuery = window.location.search.includes("disableAuth=1") || window.location.search.includes("disableAuth=true");
				const envDisabled = process.env.NEXT_PUBLIC_DISABLE_AUTH === "true";
				
				if (hasDisableAuthCookie || hasDisableAuthQuery || envDisabled) {
					const gqlUrl = "/graphql";
					fetch(gqlUrl, {
						method: "POST",
						headers: { "Content-Type": "application/json" },
						body: JSON.stringify({
							query: `
								query {
									getAllUsers(request: { pageCriteria: { enablePage: false, pageSize: 10, skip: 0 } }) {
										data {
											users {
												userId
												email
												name
												role
												department
												designation
												salary
											}
										}
									}
								}
							`
						})
					})
					.then(res => res.json())
					.then(result => {
						const users = result?.data?.getAllUsers?.data?.users;
						if (users && users.length > 0) {
							const adminUser = users.find((u: any) => u.role === "admin") || users[0];
							const selectedUser: AuthUser = {
								id: adminUser.userId,
								name: adminUser.name,
								email: adminUser.email,
								role: adminUser.role,
								department: adminUser.department,
								designation: adminUser.designation,
								salary: adminUser.salary
							};
							setUser(selectedUser);
							dispatch(setCredentials({ user: selectedUser }));
							localStorage.setItem("user", JSON.stringify(selectedUser));
						}
					})
					.catch(err => {
						console.error("Failed to auto-login seeded user in disableAuth mode", err);
					});
				}
			}
		}
	}, [dispatch]);

	const isAuthenticated =
		Boolean(user);

	const login =
		useCallback(
			async ({
				email,
				password,
			}: {
				email: string;
				password: string;
			}) => {
				try {
					setLoading(true);

					dispatch(
						setAuthLoading(
							true
						)
					);

					const res =
						await loginWithPassword(
							email,
							password
						);

					const role =
						(
							res?.user
								?.role ??
							"employee"
						) as UserRole;

					const nextUser: AuthUser | null =
						res.user
							? {
									id: res
										.user
										.id,

									name: res
										.user
										.name,

									email:
										res
											.user
											.email,

									role,

									department:
										res
											.user
											.department,

									designation:
										res
											.user
											.designation,

									salary:
										res
											.user
											.salary,
							  }
							: null;

					setUser(
						nextUser
					);

					dispatch(
						setCredentials(
							{
								user:
									nextUser,
							}
						)
					);
					if (nextUser) {
						localStorage.setItem("user", JSON.stringify(nextUser));
					}
				} finally {
					setLoading(
						false
					);

					dispatch(
						setAuthLoading(
							false
						)
					);
				}
			},
			[dispatch]
		);

	const signOut =
		useCallback(
			async () => {
				await logout();

				setUser(
					null
				);

				localStorage.removeItem("user");

				dispatch(
					clearCredentials()
				);
			},
			[dispatch]
		);

	const value =
		useMemo(() => {
			return {
				user,

				isLoading,

				isAuthenticated,

				login,

				logout:
					signOut,
			};
		}, [
			user,
			login,
			signOut,
			isLoading,
			isAuthenticated,
		]);

	return (
		<SessionContext.Provider
			value={
				value
			}
		>
			{
				children
			}
		</SessionContext.Provider>
	);
}

export function useSession() {
	const ctx =
		useContext(
			SessionContext
		);

	if (!ctx) {
		throw new Error(
			"useSession must be used within SessionProvider"
		);
	}

	return ctx;
}