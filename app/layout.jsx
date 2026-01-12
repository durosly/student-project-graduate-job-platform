import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import RootWrapper from "./components/root-wrapper";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata = {
	title: "FUPRE Connect - Land Your Dream Job | Hire Top Talent",
	description:
		"Connect FUPRE graduates with their dream careers. Discover top talent from Nigeria's leading university. Thousands of students and 500+ companies trust FUPRE Connect.",
	keywords: "FUPRE jobs, graduate recruitment, talent hiring, university careers, Nigeria",
};
export default function RootLayout({ children }) {
	return (
		<html lang="en">
			<body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
				<RootWrapper>{children}</RootWrapper>
			</body>
		</html>
	);
}
