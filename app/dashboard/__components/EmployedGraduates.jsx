"use client";

const DUMMY_EMPLOYEES = [
	{
		id: 1,
		name: "Oghenevwede James",
		degree: "B.Sc Computer Science",
		jobTitle: "Software Engineer",
		employer: "Andela",
		employmentDate: "2024-10-12",
		status: "Employed",
	},
	{
		id: 2,
		name: "Faith Okoro",
		degree: "B.Sc Computer Science",
		jobTitle: "Data Analyst",
		employer: "MTN Nigeria",
		employmentDate: "2024-09-05",
		status: "Employed",
	},
	{
		id: 3,
		name: "Chioma Adeyemi",
		degree: "B.Sc Information Technology",
		jobTitle: "Frontend Developer",
		employer: "Skyline Technologies",
		employmentDate: "2024-08-20",
		status: "Employed",
	},
	{
		id: 4,
		name: "Tunde Okafor",
		degree: "B.Sc Computer Science",
		jobTitle: "Backend Developer",
		employer: "Interswitch",
		employmentDate: "2024-07-15",
		status: "Employed",
	},
	{
		id: 5,
		name: "Amara Eze",
		degree: "B.Sc Software Engineering",
		jobTitle: "QA Engineer",
		employer: "BudPay",
		employmentDate: "2024-11-02",
		status: "Employed",
	},
	{
		id: 6,
		name: "Blessing Chukwu",
		degree: "B.Sc Information Technology",
		jobTitle: "IT Support Specialist",
		employer: "GreenField Oil & Gas",
		employmentDate: "2024-06-10",
		status: "Employed",
	},
	{
		id: 7,
		name: "Zainab Muhammad",
		degree: "B.Sc Computer Science",
		jobTitle: "UI/UX Designer",
		employer: "Paystack",
		employmentDate: "2024-05-18",
		status: "Employed",
	},
	{
		id: 8,
		name: "Emeka Okonkwo",
		degree: "B.Sc Cybersecurity",
		jobTitle: "Security Analyst",
		employer: "SystemSpecs",
		employmentDate: "2024-04-25",
		status: "Employed",
	},
	{
		id: 9,
		name: "Ngozi Nneka",
		degree: "B.Sc Computer Science",
		jobTitle: "DevOps Engineer",
		employer: "Flutterwave",
		employmentDate: "2024-03-12",
		status: "Employed",
	},
	{
		id: 10,
		name: "Jamal Hassan",
		degree: "B.Sc Information Technology",
		jobTitle: "Product Manager",
		employer: "Lemonade Finance",
		employmentDate: "2024-02-28",
		status: "Employed",
	},
];

const formatDate = (dateString) => {
	const date = new Date(dateString);
	return new Intl.DateTimeFormat("en-US", {
		year: "numeric",
		month: "short",
		day: "numeric",
	}).format(date);
};

export default function EmployedGraduates() {
	const totalEmployed = DUMMY_EMPLOYEES.length;

	return (
		<div className="w-full px-4 py-8">
			{/* Header */}
			<div className="mb-8">
				<h1 className="text-3xl font-bold text-base-900 mb-2">Employed Graduates Tracking</h1>
				<p className="text-base-600">Monitor graduates currently employed in the job market</p>
			</div>

			{/* Summary Stats Card */}
			<div className="mb-8">
				<div className="card bg-primary shadow-lg">
					<div className="card-body">
						<div className="flex items-center justify-between">
							<div>
								<h2 className="card-title text-white">Total Employed Graduates</h2>
								<p className="text-primary-content opacity-90 text-sm">Tracked placement success count</p>
							</div>
							<div className="text-5xl font-bold text-white">{totalEmployed}</div>
						</div>
					</div>
				</div>
			</div>

			{/* Table */}
			<div className="overflow-x-auto bg-base-100 rounded-lg shadow-lg">
				<table className="table w-full">
					<thead className="bg-base-200">
						<tr>
							<th className="text-base-900 font-bold">Name</th>
							<th className="text-base-900 font-bold">Degree</th>
							<th className="text-base-900 font-bold">Job Title</th>
							<th className="text-base-900 font-bold">Employer</th>
							<th className="text-base-900 font-bold">Employment Date</th>
							<th className="text-base-900 font-bold">Status</th>
						</tr>
					</thead>
					<tbody>
						{DUMMY_EMPLOYEES.map((employee) => (
							<tr key={employee.id} className="hover:bg-base-200 transition-colors">
								<td className="font-semibold text-base-900">{employee.name}</td>
								<td className="text-sm text-base-700">{employee.degree}</td>
								<td className="text-sm text-base-700">{employee.jobTitle}</td>
								<td className="text-sm text-base-700">{employee.employer}</td>
								<td className="text-sm text-base-700">{formatDate(employee.employmentDate)}</td>
								<td>
									<span className="badge badge-success gap-2">
										<span className="inline-block w-2 h-2 bg-white rounded-full"></span>
										{employee.status}
									</span>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>

			{/* Footer Info */}
			<div className="mt-6 text-center text-sm text-base-600">
				<p>Showing {totalEmployed} employed graduates from the system</p>
			</div>
		</div>
	);
}
