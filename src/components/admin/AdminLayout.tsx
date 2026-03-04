import { useEffect } from "react";
import { Outlet, useNavigate, Link, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import {
    LayoutDashboard,
    Image as ImageIcon,
    MessageSquare,
    LogOut,
    Menu,
} from "lucide-react";
import {
    Sheet,
    SheetContent,
    SheetTrigger,
} from "@/components/ui/sheet";

const AdminLayout = () => {
    const { user, loading, signOut } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        if (!loading && !user) {
            navigate("/admin/login");
        }
    }, [user, loading, navigate]);

    if (loading) return <div className="flex h-screen items-center justify-center">Loading...</div>;

    const handleSignOut = async () => {
        await signOut();
        navigate("/admin/login");
    };

    const NavContent = () => (
        <div className="h-full flex flex-col gap-4 py-4">
            <div className="px-3 py-2">
                <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
                    Admin Dashboard
                </h2>
                <div className="space-y-1">
                    <Button
                        variant={location.pathname === "/admin" ? "secondary" : "ghost"}
                        className="w-full justify-start"
                        asChild
                    >
                        <Link to="/admin">
                            <LayoutDashboard className="mr-2 h-4 w-4" />
                            Overview
                        </Link>
                    </Button>
                    <Button
                        variant={location.pathname === "/admin/images" ? "secondary" : "ghost"}
                        className="w-full justify-start"
                        asChild
                    >
                        <Link to="/admin/images">
                            <ImageIcon className="mr-2 h-4 w-4" />
                            Manage Images
                        </Link>
                    </Button>
                    <Button
                        variant={location.pathname === "/admin/contacts" ? "secondary" : "ghost"}
                        className="w-full justify-start"
                        asChild
                    >
                        <Link to="/admin/contacts">
                            <MessageSquare className="mr-2 h-4 w-4" />
                            Messages
                        </Link>
                    </Button>
                </div>
            </div>
            <div className="mt-auto px-3">
                <Button variant="outline" className="w-full justify-start" onClick={handleSignOut}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign Out
                </Button>
            </div>
        </div>
    );

    return (
        <div className="flex min-h-screen">
            {/* Desktop Sidebar */}
            <div className="hidden border-r bg-muted/40 md:block md:w-64">
                <NavContent />
            </div>

            {/* Mobile Sidebar */}
            <div className="md:hidden fixed top-4 left-4 z-50">
                <Sheet>
                    <SheetTrigger asChild>
                        <Button variant="outline" size="icon">
                            <Menu className="h-4 w-4" />
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-64 p-0">
                        <NavContent />
                    </SheetContent>
                </Sheet>
            </div>

            {/* Main Content */}
            <div className="flex-1 p-8 pt-16 md:pt-8 overflow-y-auto">
                <Outlet />
            </div>
        </div>
    );
};

export default AdminLayout;
