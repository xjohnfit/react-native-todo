import type { Priority } from "@/types/todo";
import { Text, View } from "react-native";

interface Props {
    priority: Priority;
}

const config: Record<Priority, { label: string; bg: string; text: string; }> = {
    low: { label: "Low", bg: "bg-emerald-500/10", text: "text-emerald-400" },
    medium: { label: "Medium", bg: "bg-amber-500/10", text: "text-amber-400" },
    high: { label: "High", bg: "bg-rose-500/10", text: "text-rose-400" },
};

export function PriorityBadge({ priority }: Props) {
    const { label, bg, text } = config[priority];
    return (
        <View className={`rounded-md px-2 py-0.5 ${bg}`}>
            <Text className={`text-xs font-medium ${text}`}>{label}</Text>
        </View>
    );
}
