import React from "react";
import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";
import {
    Toaster
} from "@/components/ui/sonner";
import {
    ThemeProvider
} from "@/lib/theme";
import Layout from "@/components/Layout";
import Dashboard from "@/pages/Dashboard";
import Teams from "@/pages/Teams";
import TeamDetail from "@/pages/TeamDetail";
import Projects from "@/pages/Projects";
import ProjectDetail from "@/pages/ProjectDetail";
import Issues from "@/pages/Issues";
import IssueDetail from "@/pages/IssueDetail";
import Reviews from "@/pages/Reviews";
import Milestones from "@/pages/Milestones";
import CalendarPage from "@/pages/Calendar";
import Analytics from "@/pages/Analytics";
import Reports from "@/pages/Reports";
import Notifications from "@/pages/Notifications";
import Documents from "@/pages/Documents";
import Announcements from "@/pages/Announcements";
import Settings from "@/pages/Settings";
import "@/App.css";

export default function App() {
    return ( <
        ThemeProvider >
        <
        BrowserRouter >
        <
        Layout >
        <
        Routes >
        <
        Route path = "/"
        element = { < Dashboard / >
        }
        /> <
        Route path = "/teams"
        element = { < Teams / >
        }
        /> <
        Route path = "/teams/:id"
        element = { < TeamDetail / >
        }
        /> <
        Route path = "/projects"
        element = { < Projects / >
        }
        /> <
        Route path = "/projects/:id"
        element = { < ProjectDetail / >
        }
        /> <
        Route path = "/issues"
        element = { < Issues / >
        }
        /> <
        Route path = "/issues/:id"
        element = { < IssueDetail / >
        }
        /> <
        Route path = "/milestones"
        element = { < Milestones / >
        }
        /> <
        Route path = "/calendar"
        element = { < CalendarPage / >
        }
        /> <
        Route path = "/analytics"
        element = { < Analytics / >
        }
        /> <
        Route path = "/reports"
        element = { < Reports / >
        }
        /> <
        Route path = "/notifications"
        element = { < Notifications / >
        }
        /> <
        Route path = "/announcements"
        element = { < Announcements / >
        }
        /> <
        Route path = "/settings"
        element = { < Settings / >
        }
        /> <
        /Routes> <
        /Layout> <
        Toaster richColors position = "top-right" / >
        <
        /BrowserRouter> <
        /ThemeProvider>
    );
}