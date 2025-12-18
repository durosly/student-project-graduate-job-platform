import Footer from "./components/Footer";
import Link from "next/link";

function PublicLayout({ children }) {
	return (
		<div className="drawer">
			<input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
			<div className="drawer-content">
				{/* Navbar */}
				<div className="navbar bg-white shadow-md w-full sticky top-0 z-50">
					<div className="flex-none lg:hidden">
						<label htmlFor="my-drawer-2" aria-label="open sidebar" className="btn btn-square btn-ghost">
							<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block h-6 w-6 stroke-current">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
							</svg>
						</label>
					</div>
					<div className="mx-2 flex-1 px-2">
						<Link href="/" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
							FUPRE Connect
						</Link>
					</div>
					<div className="hidden flex-none lg:block">
						<ul className="menu menu-horizontal gap-1">
							<li>
								<Link href="/features">Features</Link>
							</li>
							<li>
								<Link href="/pricing">Pricing</Link>
							</li>
							<li>
								<Link href="/about">About</Link>
							</li>
							<li>
								<Link href="/contact">Contact</Link>
							</li>
							<li>
								<Link href="/resources">Resources</Link>
							</li>
						</ul>
					</div>
					<div className="flex-none gap-2">
						<Link href="/auth/login" className="btn btn-ghost text-base">
							Sign In
						</Link>
						<Link href="/auth/signup" className="btn btn-primary text-white">
							Get Started
						</Link>
					</div>
				</div>
				<main>{children}</main>

				<Footer />
			</div>
			<div className="drawer-side">
				<label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay"></label>
				<ul className="menu bg-base-200 min-h-full w-80 p-4 text-base">
					<li className="mb-4">
						<Link href="/" className="text-lg font-bold">
							FUPRE Connect
						</Link>
					</li>
					<li>
						<Link href="/features">Features</Link>
					</li>
					<li>
						<Link href="/pricing">Pricing</Link>
					</li>
					<li>
						<Link href="/about">About</Link>
					</li>
					<li>
						<Link href="/contact">Contact</Link>
					</li>
					<li>
						<Link href="/resources">Resources</Link>
					</li>
					<div className="divider my-2"></div>
					<li>
						<Link href="/auth/login">Sign In</Link>
					</li>
					<li>
						<Link href="/auth/signup" className="text-primary font-semibold">
							Get Started
						</Link>
					</li>
				</ul>
			</div>
		</div>
	);
}

export default PublicLayout;
