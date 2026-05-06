"use client";

import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { DollarSign, Clock, CheckCircle2, Wallet, History, CreditCard, ChevronRight, Package, Send, AlertCircle } from "lucide-react";
import apiClient from "@/api/apiClient";
import { toast } from "react-hot-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function MarketerCommissions() {
    const [commissions, setCommissions] = useState<any[]>([]);
    const [withdrawRequests, setWithdrawRequests] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [withdrawAmount, setWithdrawAmount] = useState("");
    const [withdrawSellerId, setWithdrawSellerId] = useState("");

    const fetchData = async () => {
        try {
            const [commRes, wdRes] = await Promise.all([
                apiClient.get("/marketer/commissions"),
                apiClient.get("/marketer/withdraw-requests")
            ]);
            setCommissions(commRes.data.data);
            setWithdrawRequests(wdRes.data.data);
        } catch (error) {
            toast.error("Failed to load earnings data");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchData(); }, []);

    const handleWithdraw = async () => {
        try {
            await apiClient.post("/marketer/withdraw", {
                sellerId: withdrawSellerId,
                amount: parseFloat(withdrawAmount)
            });
            toast.success("Withdrawal Request Sent Successfully");
            setWithdrawAmount("");
            setWithdrawSellerId("");
            fetchData();
        } catch (error) {
            toast.error("Failed to send withdrawal request");
        }
    };

    const totalEarned = commissions.reduce((sum, c) => sum + (c.commission || 0), 0);
    const totalPurchases = commissions.length;

    return (
        <div className="space-y-8 pb-12">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-black tracking-tight text-white uppercase italic">Earnings</h1>
                    <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mt-1">Full statement of your affiliate earnings</p>
                </div>
                <Dialog>
                    <DialogTrigger asChild>
                        <Button className="bg-indigo-600 hover:bg-indigo-500 text-white font-black uppercase tracking-tighter rounded-xl px-6 py-6 h-auto shadow-indigo-900/20 shadow-xl border-t border-white/10">
                            <CreditCard className="w-5 h-5 mr-2" />
                            Withdraw Funds
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-zinc-950 border-zinc-800 text-white p-8">
                        <DialogHeader>
                            <DialogTitle className="text-2xl font-black uppercase italic tracking-tighter">Request Withdrawal</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                            <p className="text-xs text-zinc-500 italic">Your withdrawal request will be sent to the seller for approval. Once approved, they will process your payment manually.</p>
                            <div className="grid gap-2">
                                <Label className="text-[10px] uppercase font-black tracking-widest text-zinc-500">Seller ID</Label>
                                <Input
                                    placeholder="Enter seller's user ID"
                                    className="bg-zinc-900 border-zinc-800 h-12"
                                    value={withdrawSellerId}
                                    onChange={(e) => setWithdrawSellerId(e.target.value)}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label className="text-[10px] uppercase font-black tracking-widest text-zinc-500">Amount (₹)</Label>
                                <Input
                                    type="number"
                                    placeholder="e.g. 5000"
                                    className="bg-zinc-900 border-zinc-800 h-12"
                                    value={withdrawAmount}
                                    onChange={(e) => setWithdrawAmount(e.target.value)}
                                />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button onClick={handleWithdraw} className="bg-white hover:bg-zinc-200 text-black w-full h-12 font-black uppercase tracking-widest text-xs">
                                <Send className="w-4 h-4 mr-2" /> Send Request
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                {[
                    { label: "Total Earnings", value: `₹${totalEarned.toLocaleString()}`, icon: Wallet, color: "text-emerald-400", bg: "bg-emerald-400/10" },
                    { label: "Total Sales", value: totalPurchases, icon: CheckCircle2, color: "text-indigo-400", bg: "bg-indigo-400/10" },
                    { label: "Pending Requests", value: withdrawRequests.filter(r => r.status === "pending").length, icon: Clock, color: "text-amber-400", bg: "bg-amber-400/10" },
                ].map((m) => (
                    <Card key={m.label} className="bg-zinc-900/50 border-zinc-800/50 backdrop-blur-xl relative overflow-hidden">
                        <div className={`absolute top-0 right-0 w-32 h-32 ${m.bg} blur-[64px] -mr-16 -mt-16 opacity-50`} />
                        <CardHeader className="pb-2">
                            <CardTitle className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-2">
                                <m.icon className={`w-3 h-3 ${m.color}`} />
                                {m.label}
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-black tracking-tighter text-white">{m.value}</div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Transaction History */}
            <Card className="bg-zinc-900/50 border-zinc-800/50 overflow-hidden backdrop-blur-xl">
                <div className="p-6 border-b border-zinc-800/50 bg-zinc-950/20 flex items-center gap-2">
                    <History className="w-4 h-4 text-zinc-500" />
                    <h2 className="text-sm font-black text-white uppercase tracking-widest italic">Transaction History</h2>
                </div>

                <Table>
                    <TableHeader className="bg-zinc-950/50 border-b border-zinc-800/50">
                        <TableRow className="border-zinc-800/50 hover:bg-transparent">
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 pl-8">Product</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 text-center">Sale Amount</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 text-center">Commission</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 text-center">Date</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 text-right pr-8">Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {commissions.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={5} className="h-64 text-center">
                                    <div className="flex flex-col items-center gap-2 opacity-20">
                                        <DollarSign className="w-12 h-12" />
                                        <p className="font-black uppercase tracking-widest text-xs italic">No Transactions Yet</p>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ) : (
                            commissions.map((c) => (
                                <TableRow key={c.id} className="border-zinc-800/50 hover:bg-zinc-800/20 transition-all group">
                                    <TableCell className="pl-8 py-5">
                                        <div className="flex items-center gap-4">
                                            <div className="h-10 w-10 rounded-xl bg-zinc-800 border border-zinc-800 flex items-center justify-center">
                                                <Package className="w-4 h-4 text-zinc-500 group-hover:text-indigo-400" />
                                            </div>
                                            <div>
                                                <p className="font-black text-sm text-white uppercase tracking-tight">{c.product?.name || "Purchase"}</p>
                                                <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-tighter">Order: {c.orderId?.substring(0, 12)}...</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-center text-sm font-bold text-zinc-300">₹{c.amount?.toLocaleString()}</TableCell>
                                    <TableCell className="text-center text-sm font-black text-emerald-400">₹{c.commission?.toLocaleString()}</TableCell>
                                    <TableCell className="text-center">
                                        <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">
                                            {new Date(c.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                                        </span>
                                    </TableCell>
                                    <TableCell className="text-right pr-8">
                                        <div className="flex flex-col items-end gap-1">
                                            <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border ${c.paymentStatus === 'completed' || c.paymentStatus === 'paid'
                                                ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                                                : 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                                                }`}>
                                                {c.paymentStatus || "pending"}
                                            </span>
                                            {c.isSuspicious && (
                                                <div className="flex items-center gap-1 text-rose-500 group relative">
                                                    <AlertCircle className="w-3 h-3" />
                                                    <span className="text-[8px] font-black uppercase tracking-tighter">Suspicious</span>
                                                    <div className="absolute bottom-full right-0 mb-2 w-48 p-2 bg-zinc-950 border border-zinc-800 rounded-lg text-[10px] text-zinc-400 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 shadow-2xl">
                                                        <p className="font-bold text-rose-500 uppercase text-[8px] mb-1">Fraud Alert</p>
                                                        {c.fraudReason || "Unusual activity detected."}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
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
