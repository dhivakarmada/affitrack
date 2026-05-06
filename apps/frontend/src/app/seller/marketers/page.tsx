"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import { Plus, Users, Search, MoreHorizontal, MousePointer2, Trash2, X, AlertCircle } from "lucide-react";
import api from "@/lib/api";
import { toast } from "react-hot-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function SellerMarketers() {
    const [marketers, setMarketers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [isAddOpen, setIsAddOpen] = useState(false);
    const [isRemoveOpen, setIsRemoveOpen] = useState(false);
    const [marketerToRemove, setMarketerToRemove] = useState<any>(null);
    const [marketerId, setMarketerId] = useState("");

    const fetchData = async () => {
        try {
            const res = await api.get("/seller/marketers");
            setMarketers(res.data.data);
        } catch (error) {
            toast.error("Failed to load marketers");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleAssociate = async () => {
        try {
            await api.post("/seller/marketers/associate", { marketerId });
            toast.success("Marketer added successfully!");
            setIsAddOpen(false);
            setMarketerId("");
            fetchData();
        } catch (error: any) {
            toast.error(error.response?.data?.error || "Marketer not found");
        }
    };

    const handleRemovePartner = async () => {
        if (!marketerToRemove) return;
        try {
            await api.delete(`/seller/marketers/${marketerToRemove.id}`);
            toast.success("Partner removed successfully");
            setIsRemoveOpen(false);
            setMarketerToRemove(null);
            fetchData();
        } catch (error: any) {
            toast.error(error.response?.data?.error || "Failed to remove partner");
        }
    };

    return (
        <div className="space-y-8 pb-12">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-black tracking-tight text-white uppercase italic leading-none">Colleagues</h1>
                    <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mt-2">Manage affiliate partnerships and tracking</p>
                </div>

                <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
                    <DialogTrigger asChild>
                        <Button className="bg-indigo-600 hover:bg-indigo-500 text-white font-black uppercase tracking-widest text-[10px] rounded-xl px-6 py-6 h-auto shadow-xl shadow-indigo-500/20">
                            <Plus className="w-4 h-4 mr-2" />
                            Invite Marketer
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-zinc-950 border-zinc-800 text-white p-8 max-w-md">
                        <DialogHeader>
                            <DialogTitle className="text-2xl font-black uppercase italic tracking-tighter">Add Partner</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-6 py-6">
                            <div className="grid gap-3">
                                <Label className="text-[10px] uppercase font-black tracking-[0.2em] text-zinc-500">Marketer Unique ID</Label>
                                <Input
                                    placeholder="e.g. MKT_BYA4JJ"
                                    className="bg-zinc-900 border-zinc-800 h-14 font-black uppercase tracking-tight text-white text-lg placeholder:text-zinc-700"
                                    value={marketerId}
                                    onChange={(e) => setMarketerId(e.target.value)}
                                />
                                <p className="text-[10px] text-zinc-600 font-bold uppercase leading-relaxed">
                                    Enter the unique ID provided by the marketer to link them to your store.
                                </p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <Button onClick={handleAssociate} className="bg-white hover:bg-zinc-200 text-black w-full h-14 font-black uppercase tracking-widest text-xs rounded-xl">
                                Verify & Add Partner
                            </Button>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>

            {/* REMOVE PARTNER DIALOG */}
            <Dialog open={isRemoveOpen} onOpenChange={setIsRemoveOpen}>
                <DialogContent className="bg-zinc-950 border-zinc-800 text-white p-8 max-w-sm rounded-3xl overflow-hidden">
                    <div className="flex flex-col items-center text-center gap-6">
                        <div className="h-20 w-20 bg-rose-500/10 rounded-full flex items-center justify-center">
                            <Trash2 className="w-10 h-10 text-rose-500" />
                        </div>
                        
                        <DialogHeader className="space-y-2">
                            <DialogTitle className="text-3xl font-black uppercase italic tracking-tighter text-rose-500 leading-none text-center">
                                End Partnership
                            </DialogTitle>
                            <p className="text-sm text-zinc-400 leading-relaxed font-medium px-4 text-center">
                                Are you sure you want to remove <span className="text-white font-bold">{marketerToRemove?.name}</span>? This will stop all tracking for links associated with this partner.
                            </p>
                        </DialogHeader>

                        <div className="w-full space-y-3 pt-4">
                            <Button 
                                onClick={handleRemovePartner} 
                                className="bg-rose-600 hover:bg-rose-500 w-full h-14 font-black uppercase tracking-widest text-xs rounded-2xl shadow-lg shadow-rose-600/20 active:scale-95 transition-all"
                            >
                                Remove Partner
                            </Button>
                            <Button 
                                variant="ghost"
                                onClick={() => setIsRemoveOpen(false)} 
                                className="w-full h-12 font-black uppercase tracking-widest text-xs text-zinc-500 hover:text-white hover:bg-white/5 rounded-2xl transition-all"
                            >
                                Cancel
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>

            <Card className="bg-zinc-900/50 border-zinc-800/50 overflow-hidden backdrop-blur-xl">
                <div className="p-6 border-b border-zinc-800/50 flex items-center gap-4">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
                        <Input 
                            placeholder="SEARCH BY NAME, EMAIL OR ID..." 
                            className="pl-12 bg-zinc-950/50 border-zinc-800 h-12 font-black uppercase text-[10px] tracking-widest text-white placeholder:text-zinc-700 rounded-xl"
                        />
                    </div>
                </div>
                <Table>
                    <TableHeader className="bg-zinc-950/50 border-b border-zinc-800/50">
                        <TableRow className="border-zinc-800/50 hover:bg-transparent">
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 pl-8">Marketer</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 text-center">ID</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 text-center">Clicks</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 text-center">ATC</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 text-center">Sales</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 text-center">Revenue</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 text-center">Alerts</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 text-right pr-8">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {marketers.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={7} className="h-64 text-center">
                                    <div className="flex flex-col items-center gap-2 opacity-20">
                                        <Users className="w-12 h-12 text-zinc-500" />
                                        <p className="font-black uppercase tracking-widest text-xs italic">No Partners Found</p>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ) : (
                            marketers.map((marketer) => (
                                <TableRow key={marketer.id} className="border-zinc-800/50 hover:bg-zinc-800/20 transition-all group">
                                    <TableCell className="pl-8 py-5">
                                        <div className="flex items-center gap-4">
                                            <div className="h-10 w-10 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center font-black text-xs text-zinc-500">
                                                {marketer.name?.[0]}
                                            </div>
                                            <div>
                                                <p className="font-black text-sm text-white uppercase tracking-tight">{marketer.name}</p>
                                                <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-tight italic">{marketer.email}</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <span className="inline-flex px-3 py-1 bg-zinc-950 border border-zinc-800 rounded-lg text-[9px] font-mono text-zinc-500 uppercase">
                                            {marketer.marketerId || marketer.id.slice(0, 8)}
                                        </span>
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <div className="flex flex-col items-center">
                                            <span className="text-sm font-black text-zinc-100">{marketer.clicks || 0}</span>
                                            <MousePointer2 className="w-3 h-3 text-zinc-700" />
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-center font-black text-zinc-100 text-sm">{marketer.atc || 0}</TableCell>
                                    <TableCell className="text-center font-black text-emerald-400 text-sm">{marketer.sales || 0}</TableCell>
                                    <TableCell className="text-center font-black text-indigo-400 text-sm">₹{marketer.revenue?.toLocaleString() || 0}</TableCell>
                                    <TableCell className="text-center">
                                        {marketer.fraud_count > 0 ? (
                                            <div className="inline-flex items-center gap-1.5 px-2 py-1 bg-rose-500/10 border border-rose-500/20 rounded-lg">
                                                <AlertCircle className="w-3 h-3 text-rose-500" />
                                                <span className="text-[10px] font-black text-rose-500">{marketer.fraud_count}</span>
                                            </div>
                                        ) : (
                                            <span className="text-[10px] font-black text-zinc-700 uppercase tracking-widest">None</span>
                                        )}
                                    </TableCell>
                                    <TableCell className="text-right pr-8">
                                         <DropdownMenu>
                                             <DropdownMenuTrigger asChild>
                                                 <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-500 hover:text-white rounded-lg">
                                                     <MoreHorizontal className="w-4 h-4" />
                                                 </Button>
                                             </DropdownMenuTrigger>
                                             <DropdownMenuContent align="end" className="bg-zinc-950 border-zinc-800 text-white shadow-2xl">
                                                 <DropdownMenuLabel className="text-[10px] uppercase font-black tracking-widest text-zinc-500 px-4 py-3">Partner Actions</DropdownMenuLabel>
                                                 <DropdownMenuSeparator className="bg-zinc-800" />
                                                 <DropdownMenuItem className="focus:bg-indigo-600 focus:text-white px-4 py-3 cursor-pointer" onClick={() => toast.success("Redirecting to performance data...")}>
                                                     <MousePointer2 className="w-3.5 h-3.5 mr-3 opacity-50" />
                                                     <span className="text-xs font-bold uppercase tracking-tight">View Performance</span>
                                                 </DropdownMenuItem>
                                                 <DropdownMenuItem 
                                                     className="focus:bg-indigo-600 focus:text-white px-4 py-3 cursor-pointer"
                                                     onClick={() => {
                                                         navigator.clipboard.writeText(marketer.marketerId || marketer.id);
                                                         toast.success("Marketer ID copied!");
                                                     }}
                                                 >
                                                     <Users className="w-3.5 h-3.5 mr-3 opacity-50" />
                                                     <span className="text-xs font-bold uppercase tracking-tight">Copy Partner ID</span>
                                                 </DropdownMenuItem>
                                                 <DropdownMenuSeparator className="bg-zinc-800" />
                                                 <DropdownMenuItem 
                                                    className="focus:bg-rose-600 focus:text-white px-4 py-3 cursor-pointer text-rose-500"
                                                    onClick={() => {
                                                        setMarketerToRemove(marketer);
                                                        setIsRemoveOpen(true);
                                                    }}
                                                 >
                                                     <Plus className="w-3.5 h-3.5 mr-3 rotate-45" />
                                                     <span className="text-xs font-bold uppercase tracking-tight">Remove Partner</span>
                                                 </DropdownMenuItem>
                                             </DropdownMenuContent>
                                         </DropdownMenu>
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
