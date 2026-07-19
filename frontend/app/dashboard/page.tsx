"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Line, Pie } from "react-chartjs-2";
import "chart.js/auto";
import axios from "axios";
import Link from "next/link";


export default function Dashboard() {
  const router = useRouter();
  const [role, setRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const jwt = localStorage.getItem("JWT");
    const userRole = localStorage.getItem("role");

    if (!jwt) {
      router.push("/");
      return;
    }

    setRole(userRole);
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <p className="text-lg font-semibold">Loading...</p>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto text-black">
      {role === "student" ? <StudentDashboard /> : <TeacherDashboard />}
    </div>
  );
}

function StudentDashboard() {
  const [lineData, setLineData] = useState<any>(null);
  const [pieData, setPieData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAssignmentStats() {
      try {
        const res = await axios.get(
          "https://studious-palm-tree-r44qq6rg9qrghpv75-5000.app.github.dev/user/userinfo",
          {
            headers: {
              Authorization: localStorage.getItem("JWT") || "",
            },
          }
        );
        const data = res.data.message;
        console.log(data)
        const submittedCount = data.subbmited || 10;
        const acceptedCount = data.accepted || 8;
        const pendingCount = submittedCount - acceptedCount;

        const line = {
          labels: ["June","July","Aug","Sep"],
          datasets: [
            {
              label: "Assignments Submitted",
              data: [submittedCount,15,2,29],
              borderColor: "#3b82f6",
              backgroundColor: "rgba(59, 130, 246, 0.2)",
            },
          ],
        };

        const pie = {
          labels: ["Submitted", "Accepted", "Pending"],
          datasets: [
            {
              data: [submittedCount, acceptedCount, pendingCount],
              backgroundColor: ["#22c55e", "#0000FF", "#ef4444"],
            },
          ],
        };

        setLineData(line);
        setPieData(pie);
        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch user data:", err);
        setLoading(false);
      }
    }

    fetchAssignmentStats();
  }, []);

  if (loading) return <p>Loading student dashboard...</p>;

  return (
    <div>
  <div className="flex justify-between items-center mb-5">
  <h2 className="text-2xl font-bold text-white">
    Assignment Dashboard
  </h2>

<Link href="/Student">  <button className="border border-solid border-white rounded-2xl  bg-navy-700 px-10 py-3 text-base font-medium text-white transition duration-200 hover:bg-navy-800 active:bg-navy-900 dark:bg-white/10 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/30">
    Upload Assignments
  </button></Link>
</div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-4 bg-white shadow-md rounded-lg text-black">
          <h3 className="font-medium mb-2">Monthly Submissions</h3>
          <Line data={lineData} />
        </div>
        <div className="p-4 bg-white shadow-md rounded-lg text-black">
          <h3 className="font-medium mb-2">Submission Overview</h3>
          <Pie data={pieData} />
        </div>
      </div>

      <div className="mt-6 p-4 bg-white shadow-md rounded-lg text-black">
        <h3 className="font-medium mb-2">Class Timetable</h3>
        <ul>
          <li>📌 Monday - Math (9 AM)</li>
          <li>📌 Tuesday - Science (11 AM)</li>
        </ul>
      </div>
    </div>
  );
}

function TeacherDashboard() {
  const performanceData = {
    labels: ["Sem 1", "Sem 2", "Sem 3", "Sem 4"],
    datasets: [
      {
        label: "Average GPA",
        data: [3.5, 3.6, 3.2, 3.8],
        borderColor: "#ef4444",
        backgroundColor: "rgba(239, 68, 68, 0.2)",
      },
    ],
  };

  return (
    <div>
 <div className="flex justify-between items-center mb-5">
  <h2 className="text-2xl font-bold text-white">
    Teacher Dashboard
  </h2>

<div className="flex gap-2">
  <Link href="/assignment">  <button className="border border-solid border-white rounded-2xl  bg-navy-700 px-10 py-3 text-base font-medium text-white transition duration-200 hover:bg-navy-800 active:bg-navy-900 dark:bg-white/10 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/30">
    Upload Assignments
  </button></Link>
<Link href="/Accept">  <button className="border border-solid border-white rounded-2xl  bg-navy-700 px-10 py-3 text-base font-medium text-white transition duration-200 hover:bg-navy-800 active:bg-navy-900 dark:bg-white/10 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/30">
    Accept Assignments
  </button></Link>
</div>
</div>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-4 bg-white shadow-md rounded-lg text-black">
          <h3 className="font-medium mb-2">Attendance Insights</h3>
        <p>Self-attendance: 90%</p>
<p>Student Attendance Tracking: Avg 85%</p>
<p>Student Assignment Submission: Avg 75%</p>
<p>Student Marks: Avg 56/100</p>
<p>Lecture Completion Rate: 80%</p>
<p>Class Participation: Avg 70%</p>
<p>Quiz Performance: Avg 62%</p>
<p>Project Submission Rate: 78%</p>
<p>Lab Work Completion: 82%</p>
<p>Internal Assessment Score: Avg 64/100</p>
        </div>
        <div className="p-4 bg-white shadow-md rounded-lg text-black">
          <h3 className="font-medium mb-2">Class Performance Overview</h3>
          <Line data={performanceData} />
        </div>
      </div>

      <div className="mt-6 p-4 bg-white shadow-md rounded-lg text-black">
        <h3 className="font-medium mb-2">Weekly Teaching Schedule</h3>
       <ul>
  <li>📌 Monday - Physics (9:00 - 9:45 AM) | Room D1</li>
  <li>📌 Monday - Mathematics (9:45 - 10:30 AM) | Room D2</li>
  <li>📌 Monday - Computer Science (10:30 - 11:00 AM) | Room D3</li>

  <li>☕ Break (11:00 - 11:45 AM)</li>

  <li>📌 Monday - Chemistry (11:45 - 12:30 PM) | Room D1</li>
  <li>📌 Monday - Free Lecture / Faculty Time (12:30 - 1:15 PM) | Room D4</li>
  <li>📌 Monday - Electronics (1:15 - 2:00 PM) | Room D5</li>

  <li>📌 Wednesday - Mathematics (9:00 - 9:45 AM) | Room D2</li>
  <li>📌 Wednesday - Physics (9:45 - 10:30 AM) | Room D3</li>
  <li>📌 Wednesday - Free Lecture / Faculty Time (10:30 - 11:00 AM) | Room D4</li>

  <li>☕ Break (11:00 - 11:45 AM)</li>

  <li>📌 Wednesday - Computer Science (11:45 - 12:30 PM) | Room D1</li>
  <li>📌 Wednesday - Chemistry (12:30 - 1:15 PM) | Room D2</li>
  <li>📌 Wednesday - Free Lecture / Faculty Time (1:15 - 2:00 PM) | Room D5</li>
</ul>
      </div>
    </div>
  );
}