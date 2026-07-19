'use client';

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const FacultyDashboard: React.FC = () => {
  const [assignments, setAssignments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const fetchAssignments = async () => {
    try {
      const response = await axios.get(
        'https://studious-palm-tree-r44qq6rg9qrghpv75-5000.app.github.dev/submissions/allassignments'
      );
console.log(response.data)
      setAssignments(response.data);
    } catch (error) {
      console.error('Error fetching assignments:', error);
    } finally {
      setLoading(false);
      
    }
  };

  useEffect(() => {
    const role = localStorage.getItem("role");

    if (role !== "teacher") {
      alert("You can't access this page unless you are faculty.");
      router.push("/Err");
      return;
    }

    fetchAssignments();
  }, [router]);

  const handleAcceptAssignment = async (assignmentId: string, studentId: string) => {
    try {
      await axios.post(
        'https://studious-palm-tree-r44qq6rg9qrghpv75-5000.app.github.dev/submissions/accept-assignment',
        { assignmentId, studentId }
      );

      alert('Assignment accepted!');
      fetchAssignments();
    } catch (error) {
      console.error('Error accepting assignment:', error);
      alert('Something went wrong while accepting the assignment.');
    }
  };

  const handleRejectAssignment = async (assignmentId: string, studentId: string) => {
    try {
      await axios.post(
        'https://studious-palm-tree-r44qq6rg9qrghpv75-5000.app.github.dev/submissions/reject-assignment',
        { assignmentId, studentId }
      );

      alert('Assignment rejected!');
      fetchAssignments();
    } catch (error) {
      console.error('Error rejecting assignment:', error);
      alert('Something went wrong while rejecting the assignment.');
    }
  };

  const generateReport = () => {
    const doc = new jsPDF();

    doc.text("Student Assignment Report", 14, 15);

    const tableData = assignments.map((a) => [
      a.studentId._id || "N/A",
      `${a.studentId?.first_name || ""} ${a.studentId?.last_name || ""}`,
      a.assignmentId?.subject || "N/A",
      a.status || "N/A"
    ]);

    autoTable(doc, {
      startY: 25,
      head: [["Student Enrollment","Student Name", "Subject", "Status"]],
      body: tableData
    });

    doc.save("assignment-report.pdf");
  };

  if (loading) return <p className="p-6">Loading assignments...</p>;

  return (
    <div className="p-6">

      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-semibold">Faculty Dashboard</h1>

        <button
          onClick={generateReport}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Download Assignment Report
        </button>
      </div>

      <table className="min-w-full border-collapse border border-gray-200">
        <thead>
          <tr>
            <th className="px-4 py-2 border-b text-left">Student Name</th>
            <th className="px-4 py-2 border-b text-left">Assignment</th>
            <th className="px-4 py-2 border-b text-left">View</th>
            <th className="px-4 py-2 border-b text-left">Status</th>
            <th className="px-4 py-2 border-b text-left">Actions</th>
          </tr>
        </thead>

        <tbody>
          {assignments.map((assignment) => (
            <tr key={assignment._id}>
              <td className="px-4 py-2 border-b">
                {assignment.studentId?.first_name} {assignment.studentId?.last_name}
              </td>

              <td className="px-4 py-2 border-b">
                {assignment.assignmentId?.subject || 'N/A'}
              </td>

              <td className="px-4 py-2 border-b">
                {assignment.submittedFile ? (
                  <a
                    href={assignment.submittedFile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline"
                  >
                    View Assignment
                  </a>
                ) : (
                  'No file submitted'
                )}
              </td>

              <td className="px-4 py-2 border-b">
                {assignment.status}
              </td>

              <td className="px-4 py-2 border-b">
                {assignment.status === 'submitted' && (
                  <div className="flex gap-3">
                    <button
                      onClick={() =>
                        handleAcceptAssignment(
                          assignment.assignmentId._id,
                          assignment.studentId._id
                        )
                      }
                      className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                    >
                      Accept
                    </button>

                    <button
                      onClick={() =>
                        handleRejectAssignment(
                          assignment.assignmentId._id,
                          assignment.studentId._id
                        )
                      }
                      className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                    >
                      Reject
                    </button>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
};

export default FacultyDashboard;