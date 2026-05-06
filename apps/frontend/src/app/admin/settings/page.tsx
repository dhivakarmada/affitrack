"use client";

import React, { useEffect, useState } from "react";
import {
    Settings,
    Shield,
    Globe,
    Watch,
    Save,
    Info
} from "lucide-react";
import apiClient from "@/api/apiClient";
import { toast } from "react-hot-toast";

export default function PlatformSettings() {
    const [settings, setSettings] = useState<any>({
        globalCommissionRate: 0.10,
        cookieLifespanDays: 30,
        loginAttemptsLimit: 5,
        sessionTimeoutMins: 60
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const response = await apiClient.get("/admin/settings");
                setSettings(response.data.data);
            } catch (error) {
                toast.error("Failed to load settings");
            } finally {
                setLoading(false);
            }
        };
        fetchSettings();
    }, []);

    const handleSave = async () => {
        setSaving(true);
        try {
            await apiClient.patch("/admin/settings", settings);
            toast.success("Settings updated platform-wide");
        } catch (error) {
            toast.error("Save failed");
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="p-10 animate-pulse text-zinc-600">Loading platform configuration...</div>;

    return (
        <div className="max-w-4xl space-y-12">
            <div>
                <h2 className="text-2xl font-bold font-display">Platform Infrastructure</h2>
                <p className="text-zinc-500">Configure global parameters and security constraints</p>
            </div>

            <div className="grid grid-cols-1 gap-8">
                {/* Commission Config */}
                <section className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden backdrop-blur-sm">
                    <div className="p-6 border-b border-zinc-800 flex items-center gap-4">
                        <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400"><Globe size={22} /></div>
                        <div>
                            <h3 className="font-bold">Commission Logic</h3>
                            <p className="text-xs text-zinc-500">Global defaults for the rule-engine</p>
                        </div>
                    </div>
                    <div className="p-8 space-y-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium">Platform Default Rate</p>
                                <p className="text-xs text-zinc-500">Fallback rate if no specific rules match</p>
                            </div>
                            <div className="relative w-32">
                                <input
                                    type="number"
                                    step="0.01"
                                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-4 pr-10 text-right font-bold"
                                    value={settings.globalCommissionRate}
                                    onChange={(e) => setSettings({ ...settings, globalCommissionRate: parseFloat(e.target.value) })}
                                />
                                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 font-bold">%</span>
                            </div>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium">Cookie Attribution Lifespan</p>
                                <p className="text-xs text-zinc-500">Days the affiliate tracking stays active</p>
                            </div>
                            <div className="relative w-32">
                                <input
                                    type="number"
                                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-4 text-right font-bold"
                                    value={settings.cookieLifespanDays}
                                    onChange={(e) => setSettings({ ...settings, cookieLifespanDays: parseInt(e.target.value) })}
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Security Config */}
                <section className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden backdrop-blur-sm">
                    <div className="p-6 border-b border-zinc-800 flex items-center gap-4">
                        <div className="p-2 bg-amber-500/10 rounded-lg text-amber-400"><Shield size={22} /></div>
                        <div>
                            <h3 className="font-bold">Security & Auth</h3>
                            <p className="text-xs text-zinc-500">Brute-force protection and session rules</p>
                        </div>
                    </div>
                    <div className="p-8 space-y-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium">Brute-force Threshold</p>
                                <p className="text-xs text-zinc-500">Failed login attempts before temporary block</p>
                            </div>
                            <div className="relative w-32">
                                <input
                                    type="number"
                                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-4 text-right font-bold"
                                    value={settings.loginAttemptsLimit}
                                    onChange={(e) => setSettings({ ...settings, loginAttemptsLimit: parseInt(e.target.value) })}
                                />
                            </div>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium">Auto-Signout Timeout</p>
                                <p className="text-xs text-zinc-500">Minutes of inactivity before session expiry</p>
                            </div>
                            <div className="relative w-32">
                                <input
                                    type="number"
                                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-4 text-right font-bold"
                                    value={settings.sessionTimeoutMins}
                                    onChange={(e) => setSettings({ ...settings, sessionTimeoutMins: parseInt(e.target.value) })}
                                />
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            <div className="flex justify-end pt-8">
                <button
                    onClick={handleSave}
                    disabled={saving}
                    className="flex items-center gap-2 px-8 py-4 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-2xl transition-all shadow-xl shadow-purple-500/20 disabled:opacity-50"
                >
                    <Save size={20} />
                    {saving ? "Deploying Changes..." : "Push Config Update"}
                </button>
            </div>

            <div className="p-4 bg-blue-500/5 border border-blue-500/20 rounded-2xl flex gap-4">
                <Info className="text-blue-400 shrink-0" size={20} />
                <p className="text-xs text-blue-400/80 leading-relaxed font-medium">
                    Updating these settings will apply immediately to all system components. Cookie lifespan updates will only affect new tracking events. Login security changes will apply globaly to all user roles.
                </p>
            </div>
        </div>
    );
}
