import React, { useState } from 'react';
import { FileText, Clock, CheckCircle, XCircle, ThumbsUp, ThumbsDown, Search, Filter, TrendingUp, AlertTriangle } from 'lucide-react';

interface SentimentReport {
  id: number;
  customerName: string;
  salesman: string;
  date: string;
  report: string;
  currentSentiment: 'Positive' | 'Negative' | 'Neutral';
  status: 'Pending' | 'Approved' | 'Rejected';
}

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [sentimentFilter, setSentimentFilter] = useState<string>('All');
  
  const [reports, setReports] = useState<SentimentReport[]>([
    {
      id: 1,
      customerName: "ChemCore Industries",
      salesman: "John Smith",
      date: "2025-01-15",
      report: "Positive feedback on new polymer compound. Client satisfied with quality improvements.",
      currentSentiment: "Positive",
      status: "Pending"
    },
    {
      id: 2,
      customerName: "Advanced Materials Co",
      salesman: "Sarah Johnson",
      date: "2025-01-14",
      report: "Concerns raised about delivery timelines affecting production schedule.",
      currentSentiment: "Negative",
      status: "Pending"
    },
    {
      id: 3,
      customerName: "Global Chemicals Ltd",
      salesman: "Mike Chen",
      date: "2025-01-13",
      report: "Standard order processing. No specific feedback provided by client.",
      currentSentiment: "Neutral",
      status: "Approved"
    },
    {
      id: 4,
      customerName: "Industrial Solutions Inc",
      salesman: "Emily Davis",
      date: "2025-01-12",
      report: "Excellent response to new catalyst formulation. Requesting larger quantities.",
      currentSentiment: "Positive",
      status: "Approved"
    },
    {
      id: 5,
      customerName: "PetroTech Systems",
      salesman: "Robert Wilson",
      date: "2025-01-11",
      report: "Quality issues with last batch. Client demanding refund and investigation.",
      currentSentiment: "Negative",
      status: "Rejected"
    }
  ]);

  // Filter reports based on search and filters
  const filteredReports = reports.filter(report => {
    const matchesSearch = report.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.salesman.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.report.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' || report.status === statusFilter;
    const matchesSentiment = sentimentFilter === 'All' || report.currentSentiment === sentimentFilter;
    
    return matchesSearch && matchesStatus && matchesSentiment;
  });

  const handleApprove = (id: number) => {
    setReports(reports.map(report => 
      report.id === id ? { ...report, status: 'Approved' } : report
    ));
  };

  const handleReject = (id: number) => {
    setReports(reports.map(report => 
      report.id === id ? { ...report, status: 'Rejected' } : report
    ));
  };

  const totalReports = reports.length;
  const pendingReports = filteredReports.filter(r => r.status === 'Pending').length;
  const approvedReports = filteredReports.filter(r => r.status === 'Approved').length;
  const rejectedReports = filteredReports.filter(r => r.status === 'Rejected').length;
  const positiveReports = filteredReports.filter(r => r.currentSentiment === 'Positive').length;

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'Positive': return 'text-green-600 bg-green-50';
      case 'Negative': return 'text-red-600 bg-red-50';
      case 'Neutral': return 'text-gray-600 bg-gray-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Approved': return 'text-green-600 bg-green-50';
      case 'Rejected': return 'text-red-600 bg-red-50';
      case 'Pending': return 'text-orange-600 bg-orange-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-extralight text-gray-900 mb-3 tracking-tight">Sentiment Review Dashboard</h1>
          <p className="text-gray-600 text-lg font-light">Chemical Company - Customer Feedback Analysis</p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-600 mx-auto mt-4"></div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200/50 p-6 hover:shadow-lg hover:scale-105 transition-all duration-300 group">
            <div className="flex items-center">
              <div className="p-3 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 group-hover:from-blue-100 group-hover:to-blue-200 transition-all duration-300">
                <FileText className="h-6 w-6 text-blue-600 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Total Reports</p>
                <p className="text-3xl font-extralight text-gray-900 mt-1">{totalReports}</p>
              </div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200/50 p-6 hover:shadow-lg hover:scale-105 transition-all duration-300 group">
            <div className="flex items-center">
              <div className="p-3 rounded-xl bg-gradient-to-br from-orange-50 to-orange-100 group-hover:from-orange-100 group-hover:to-orange-200 transition-all duration-300">
                <Clock className="h-6 w-6 text-orange-600 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Pending Review</p>
                <p className="text-3xl font-extralight text-gray-900 mt-1">{pendingReports}</p>
              </div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200/50 p-6 hover:shadow-lg hover:scale-105 transition-all duration-300 group">
            <div className="flex items-center">
              <div className="p-3 rounded-xl bg-gradient-to-br from-green-50 to-green-100 group-hover:from-green-100 group-hover:to-green-200 transition-all duration-300">
                <CheckCircle className="h-6 w-6 text-green-600 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Approved</p>
                <p className="text-3xl font-extralight text-gray-900 mt-1">{approvedReports}</p>
              </div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200/50 p-6 hover:shadow-lg hover:scale-105 transition-all duration-300 group">
            <div className="flex items-center">
              <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-50 to-emerald-100 group-hover:from-emerald-100 group-hover:to-emerald-200 transition-all duration-300">
                <TrendingUp className="h-6 w-6 text-emerald-600 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Positive Sentiment</p>
                <p className="text-3xl font-extralight text-gray-900 mt-1">{positiveReports}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200/50 p-6 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-6">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search customers, salesmen, or reports..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50/50 text-gray-900 placeholder-gray-500 transition-all duration-200"
              />
            </div>
            
            {/* Filters */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Filter className="h-4 w-4 text-gray-500" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="border border-gray-200 rounded-lg px-3 py-2 bg-gray-50/50 text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                >
                  <option value="All">All Status</option>
                  <option value="Pending">Pending</option>
                  <option value="Approved">Approved</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
              
              <select
                value={sentimentFilter}
                onChange={(e) => setSentimentFilter(e.target.value)}
                className="border border-gray-200 rounded-lg px-3 py-2 bg-gray-50/50 text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              >
                <option value="All">All Sentiment</option>
                <option value="Positive">Positive</option>
                <option value="Negative">Negative</option>
                <option value="Neutral">Neutral</option>
              </select>
            </div>
          </div>
        </div>

        {/* Sentiment Table */}
        <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200/50 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-200/50">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-light text-gray-900">Customer Sentiment Reports</h2>
              <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                {filteredReports.length} of {totalReports} reports
              </span>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50/50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Customer Name
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Salesman
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Report
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Current Sentiment
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Review Action
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white/50 divide-y divide-gray-200/30">
                {filteredReports.map((report, index) => (
                  <tr key={report.id} className="hover:bg-white/80 transition-all duration-200 group">
                    <td className="px-6 py-5 whitespace-nowrap">
                      <div className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-200">{report.customerName}</div>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      <div className="text-sm text-gray-700 font-medium">{report.salesman}</div>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      <div className="text-sm text-gray-600 font-mono">{report.date}</div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="text-sm text-gray-800 max-w-xs leading-relaxed">{report.report}</div>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold ${getSentimentColor(report.currentSentiment)} border border-current border-opacity-20`}>
                        {report.currentSentiment}
                      </span>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      {report.status === 'Pending' ? (
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleApprove(report.id)}
                            className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-semibold rounded-lg text-white bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transform hover:scale-105 transition-all duration-200 shadow-sm"
                          >
                            <ThumbsUp className="h-3 w-3 mr-1.5" />
                            Approve
                          </button>
                          <button
                            onClick={() => handleReject(report.id)}
                            className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-semibold rounded-lg text-white bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transform hover:scale-105 transition-all duration-200 shadow-sm"
                          >
                            <ThumbsDown className="h-3 w-3 mr-1.5" />
                            Reject
                          </button>
                        </div>
                      ) : (
                        <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold ${getStatusColor(report.status)} border border-current border-opacity-20`}>
                          {report.status}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {filteredReports.length === 0 && (
            <div className="text-center py-12">
              <AlertTriangle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No reports found</h3>
              <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;