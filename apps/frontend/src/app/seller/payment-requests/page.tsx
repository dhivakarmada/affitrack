"use client";

import React, { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Wallet, Clock, CheckCircle2, XCircle, User, DollarSign } from "lucide-react";
import apiClient from "@/api/apiClient";
import { toast } from "react-hot-toast";

export default function SellerPaymentRequests() {
    const [requests, setRequests] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchRequests = async () => {
        setLoading(true);
        try {
            const res = await apiClient.get("/seller/payment-requests");
            setRequests(res.data.data);
        } catch (error) {
            toast.error("Failed to load payment requests");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchRequests(); }, []);

    const handleAction = async (id: string, status: string) => {
        try {
            await apiClient.patch(`/seller/payment-requests/${id}`, { status });
            toast.success(`Request ${status}`);
            fetchRequests();
        } catch (error) {
            toast.error("Failed to update request");
        }
    };

    const statusBadge = (status: string) => {
        const map: Record<string, string> = {
            pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
            approved: "bg-blue-500/10 text-blue-400 border-blue-500/20",
            completed: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
            rejected: "bg-red-500/10 text-red-400 border-red-500/20",
        };
        return map[status] || "bg-zinc-800 text-zinc-500 border-zinc-700";
    };

    const pendingCount = requests.filter(r => r.status === "pending").length;
    const totalAmount = requests.filter(r => r.status === "pending").reduce((sum, r) => sum + r.amount, 0);

    return (
        <div className="space-y-8 pb-12">
            <div>
                <h1 className="text-4xl font-black tracking-tight text-white uppercase italic">Payment Requests</h1>
                <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mt-1">Manage withdrawal requests from your marketers</p>
            </div>

            {/* Summary */}
            <div className="grid grid-cols-2 gap-4">
                <Card className="bg-amber-500/5 border-amber-500/20 p-5">
                    <div className="flex items-center gap-2 mb-2">
                        <Clock className="w-4 h-4 text-amber-400" />
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Pending</span>
                    </div>
                    <p className="text-3xl font-black text-amber-400">{pendingCount}</p>
                </Card>
                <Card className="bg-indigo-500/5 border-indigo-500/20 p-5">
                    <div className="flex items-center gap-2 mb-2">
                        <DollarSign className="w-4 h-4 text-indigo-400" />
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Pending Amount</span>
                    </div>
                    <p className="text-3xl font-black text-indigo-400">₹{totalAmount.toLocaleString()}</p>
                </Card>
            </div>

            {/* Table */}
            <Card className="bg-zinc-900/50 border-zinc-800/50 overflow-hidden">
                <Table>
                    <TableHeader className="bg-zinc-950/50 border-b border-zinc-800/50">
                        <TableRow className="border-zinc-800/50 hover:bg-transparent">
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 pl-8">Marketer</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 text-center">Amount</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 text-center">Date</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 text-center">Status</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 text-right pr-8">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell colSpan={5} className="h-48 text-center text-zinc-600 animate-pulse">Loading...</TableCell>
                            </TableRow>
                        ) : requests.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={5} className="h-48 text-center">
                                    <div className="flex flex-col items-center gap-2 opacity-20">
                                        <Wallet className="w-12 h-12" />
                                        <p className="font-black uppercase tracking-widest text-xs italic">No Requests Yet</p>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ) : (
                            requests.map((req) => (
                                <TableRow key={req.id} className="border-zinc-800/50 hover:bg-zinc-800/20 transition-all">
                                    <TableCell className="pl-8 py-5">
                                        <div className="flex items-center gap-3">
                                            <div className="h-9 w-9 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center">
                                                <User className="w-4 h-4 text-indigo-400" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-sm text-white">{req.marketer?.name}</p>
                                                <p className="text-[10px] text-zinc-500 font-mono">{req.marketer?.marketerId || req.marketer?.email}</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-center text-sm font-black text-emerald-400">₹{req.amount.toLocaleString()}</TableCell>
                                    <TableCell className="text-center text-[10px] font-bold text-zinc-500 uppercase">
                                        {new Date(req.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border ${statusBadge(req.status)}`}>
                                            {req.status}
                                        </span>
                                    </TableCell>
                                    <TableCell className="text-right pr-8">
                                        {req.status === "pending" && (
                                            <div className="flex items-center justify-end gap-2">
                                                <Button
                                                    onClick={() => handleAction(req.id, "approved")}
                                                    size="sm"
                                                    className="bg-emerald-600/20 hover:bg-emerald-600 text-emerald-400 hover:text-white text-[10px] font-black uppercase h-8 px-3 border border-emerald-500/30"
                                                >
                                                    <CheckCircle2 size={12} className="mr-1" /> Approve
                                                </Button>
                                                <Button
                                                    onClick={() => handleAction(req.id, "rejected")}
                                                    size="sm"
                                                    className="bg-red-600/20 hover:bg-red-600 text-red-400 hover:text-white text-[10px] font-black uppercase h-8 px-3 border border-red-500/30"
                                                >
                                                    <XCircle size={12} className="mr-1" /> Reject
                                                </Button>
                                            </div>
                                        )}
                                        {req.status === "approved" && (
                                            <Button
                                                onClick={() => handleAction(req.id, "completed")}
                                                size="sm"
                                                className="bg-indigo-600/20 hover:bg-indigo-600 text-indigo-400 hover:text-white text-[10px] font-black uppercase h-8 px-4 border border-indigo-500/30"
                                            >
                                                Mark Paid
                                            </Button>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </Card>
        </div>
    );
}
