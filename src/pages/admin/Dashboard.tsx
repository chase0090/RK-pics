import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ImageIcon, MessageSquare } from "lucide-react";

const Dashboard = () => {
    const [stats, setStats] = useState({ images: 0, messages: 0 });

    useEffect(() => {
        const fetchStats = async () => {
            const { count: imagesCount } = await supabase
                .from("portfolio_images")
                .select("*", { count: "exact", head: true });

            const { count: messagesCount } = await supabase
                .from("contacts")
                .select("*", { count: "exact", head: true });

            setStats({
                images: imagesCount || 0,
                messages: messagesCount || 0,
            });
        };

        

        fetchStats();
    }, []);

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Images</CardTitle>
                        <ImageIcon className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.images}</div>
                        <p className="text-xs text-muted-foreground">
                            Portfolio items
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Messages</CardTitle>
                        <MessageSquare className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.messages}</div>
                        <p className="text-xs text-muted-foreground">
                            Contact form submissions
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default Dashboard;
