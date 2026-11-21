import {
    Users,
    FolderKanban,
    Eye,
    ArrowRight,
    UserPlus,
    Layers,
    TrendingUp,
    type LucideIcon
} from "lucide-react"

type FeatureItem = {
    icon: LucideIcon
    iconBg: string
    iconColor: string
    title: string
    description: string
    points: string[]
    pointsIcon: LucideIcon
}

const createFeautureItem = (
    icon: LucideIcon,
    iconBg: string,
    iconColor: string,
    title: string,
    description: string,
    points: string[],
    pointsIcon: LucideIcon
): FeatureItem => {
    return {
        icon,
        iconBg,
        iconColor,
        title,
        description,
        points,
        pointsIcon
    }
}

const features: FeatureItem[] = [
    createFeautureItem(
        Users,
        "bg-primary-container",
        "text-primary",
        "Create Teams & Members",
        "Create your team in seconds, invite members and assign roles. Everyone knows exactly what they have to do, no more confusion.",
        ["Invite members", "Assign roles", "Manage permissions"],
        UserPlus
    ),
    createFeautureItem(
        FolderKanban,
        "bg-secondary/15",
        "text-secondary",
        "Add Teams to Projects",
        "Link your teams directly to your projects. One team, one project, one clear goal. No more switching between tools.",
        ["Link team to project", "Multiple projects", "Clear ownership"],
        Layers
    ),
    createFeautureItem(
        Eye,
        "bg-warning-container",
        "text-warning",
        "Track Every Detail",
        "Watch every task, every deadline and every progress in real time. You see exactly where your project is on its path to completion.",
        ["Real-time progress", "Deadlines & tasks", "Full visibility"],
        TrendingUp
    ),
]

export default function FeaturesSection() {
    return (
        <section className="relative bg-background px-10 py-24">
            <div className="mx-auto max-w-7xl">

                {/* TITRE */}
                <div className="mx-auto max-w-2xl text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-xs font-medium text-primary">
                        <span className="h-2 w-2 rounded-full bg-primary"></span>
                        Features
                    </span>
                    <h2 className="pt-5 text-4xl font-bold leading-tight text-on-background md:text-5xl">
                        Everything you need to <span className="text-primary">manage projects</span>
                    </h2>
                    <p className="pt-4 text-lg text-muted">
                        No complexity. Just three simple steps to take your project from idea to done.
                    </p>
                </div>

                {/* LES 3 CARTES */}
                <div className="grid gap-6 pt-14 md:grid-cols-3">
                    {features.map((feature, index) => {
                        const Icon = feature.icon
                        const PointIcon = feature.pointsIcon
                        return (
                            <div
                                key={feature.title}
                                className="group relative overflow-hidden rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-2 hover:border-primary/40 hover:shadow-[0_20px_60px_var(--color-primary)]/10"
                            >
                                <span className="absolute -top-2 right-4 text-[80px] font-bold leading-none text-surface-lowest transition-colors group-hover:text-primary/10">
                                    0{index + 1}
                                </span>

                                <div className={`relative flex h-12 w-12 items-center justify-center rounded-xl ${feature.iconBg} ${feature.iconColor} transition-transform duration-300 group-hover:scale-110`}>
                                    <Icon className="h-6 w-6" />
                                </div>

                                <h3 className="relative pt-5 text-xl font-semibold text-on-background">
                                    {feature.title}
                                </h3>
                                <p className="relative pt-2 text-sm leading-relaxed text-muted">
                                    {feature.description}
                                </p>

                                <ul className="relative space-y-2.5 pt-5">
                                    {feature.points.map((point) => (
                                        <li key={point} className="flex items-center gap-2.5 text-sm text-on-background/80">
                                            <span className={`flex h-6 w-6 items-center justify-center rounded-full ${feature.iconBg}`}>
                                                <PointIcon className={`h-3.5 w-3.5 ${feature.iconColor}`} />
                                            </span>
                                            {point}
                                        </li>
                                    ))}
                                </ul>

                                <div className="relative flex items-center gap-1.5 pt-6 text-sm font-medium text-primary opacity-0 transition-all duration-300 group-hover:opacity-100">
                                    Learn more
                                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </div>
                            </div>
                        )
                    })}
                </div>

            </div>
        </section>
    )
}