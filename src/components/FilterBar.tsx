import type { Filter } from "@/types/todo";
import { Text, TouchableOpacity, View } from "react-native";

interface Props {
    filter: Filter;
    counts: { all: number; active: number; completed: number; };
    onFilterChange: (filter: Filter) => void;
}

const tabs: { key: Filter; label: string; }[] = [
    { key: "all", label: "All" },
    { key: "active", label: "Active" },
    { key: "completed", label: "Done" },
];

export function FilterBar({ filter, counts, onFilterChange }: Props) {
    return (
        <View className="flex-row bg-zinc-900 rounded-2xl p-1 mx-5 mb-5">
            {tabs.map(({ key, label }) => {
                const active = filter === key;
                return (
                    <TouchableOpacity
                        key={key}
                        onPress={() => onFilterChange(key)}
                        className={`flex-1 py-2 rounded-xl items-center ${active ? "bg-zinc-800" : ""}`}
                        activeOpacity={0.7}
                    >
                        <Text className={`text-sm font-semibold ${active ? "text-indigo-300" : "text-zinc-300"}`}>
                            {label}{" "}
                            <Text className="font-normal opacity-70">({counts[key]})</Text>
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
}
