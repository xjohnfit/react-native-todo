import type { Priority, Todo, TodoFormValues } from "@/types/todo";
import { useEffect, useState } from "react";
import {
    KeyboardAvoidingView,
    Modal,
    Platform,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

interface Props {
    visible: boolean;
    editingTodo: Todo | null;
    onClose: () => void;
    onSubmit: (values: TodoFormValues) => void;
}

const priorities: Priority[] = ["low", "medium", "high"];

const priorityLabel: Record<Priority, string> = {
    low: "Low",
    medium: "Medium",
    high: "High",
};

const priorityActiveClass: Record<Priority, string> = {
    low: "bg-emerald-500",
    medium: "bg-amber-500",
    high: "bg-rose-500",
};

const EMPTY_FORM: TodoFormValues = {
    title: "",
    description: "",
    priority: "medium",
    dueDate: "",
};

export function TodoModal({ visible, editingTodo, onClose, onSubmit }: Props) {
    const [form, setForm] = useState<TodoFormValues>(EMPTY_FORM);
    const [titleError, setTitleError] = useState("");

    useEffect(() => {
        if (visible) {
            if (editingTodo) {
                setForm({
                    title: editingTodo.title,
                    description: editingTodo.description ?? "",
                    priority: editingTodo.priority,
                    dueDate: editingTodo.dueDate ?? "",
                });
            } else {
                setForm(EMPTY_FORM);
            }
            setTitleError("");
        }
    }, [visible, editingTodo]);

    function handleSubmit() {
        if (!form.title.trim()) {
            setTitleError("Title is required");
            return;
        }
        onSubmit(form);
        onClose();
    }

    return (
        <Modal
            visible={visible}
            animationType="slide"
            transparent
            onRequestClose={onClose}
        >
            {/* Backdrop */}
            <Pressable
                className="flex-1 bg-black/60"
                onPress={onClose}
            />

            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                className="absolute bottom-0 left-0 right-0"
            >
                <View style={{ backgroundColor: 'rgba(9,9,11,0.85)' }} className="rounded-t-3xl px-6 pt-4 pb-8">
                    {/* Handle */}
                    <View className="w-10 h-1 bg-zinc-800 rounded-full self-center mb-5" />

                    <Text className="text-xl font-bold text-zinc-100 mb-5">
                        {editingTodo ? "Edit Todo" : "New Todo"}
                    </Text>

                    <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
                        {/* Title */}
                        <Text className="text-sm font-medium text-zinc-300 mb-1">
                            Title <Text className="text-rose-400">*</Text>
                        </Text>
                        <TextInput
                            value={form.title}
                            onChangeText={(text) => {
                                setForm((f) => ({ ...f, title: text }));
                                if (text.trim()) setTitleError("");
                            }}
                            placeholder="What needs to be done?"
                            placeholderTextColor="#a1a1aa"
                            className="bg-zinc-900 rounded-xl px-4 py-3 text-zinc-100 text-base mb-1"
                            returnKeyType="next"
                        />
                        {titleError ? (
                            <Text className="text-red-500 text-xs mb-2">{titleError}</Text>
                        ) : (
                            <View className="mb-3" />
                        )}

                        {/* Description */}
                        <Text className="text-sm font-medium text-zinc-300 mb-1">
                            Description
                        </Text>
                        <TextInput
                            value={form.description}
                            onChangeText={(text) => setForm((f) => ({ ...f, description: text }))}
                            placeholder="Add details (optional)"
                            placeholderTextColor="#a1a1aa"
                            multiline
                            numberOfLines={3}
                            className="bg-zinc-900 rounded-xl px-4 py-3 text-zinc-100 text-base mb-4"
                            textAlignVertical="top"
                        />

                        {/* Priority */}
                        <Text className="text-sm font-medium text-zinc-300 mb-2">
                            Priority
                        </Text>
                        <View className="flex-row gap-2 mb-4">
                            {priorities.map((p) => {
                                const active = form.priority === p;
                                return (
                                    <TouchableOpacity
                                        key={p}
                                        onPress={() => setForm((f) => ({ ...f, priority: p }))}
                                        activeOpacity={0.7}
                                        className={`flex-1 py-2.5 rounded-xl items-center border ${active
                                            ? `${priorityActiveClass[p]} border-transparent`
                                            : "border-zinc-700 bg-zinc-900"
                                            }`}
                                    >
                                        <Text
                                            className={`text-sm font-semibold ${active
                                                ? "text-white"
                                                : "text-zinc-300"
                                                }`}
                                        >
                                            {priorityLabel[p]}
                                        </Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>

                        {/* Due Date */}
                        <Text className="text-sm font-medium text-zinc-300 mb-1">
                            Due Date
                        </Text>
                        <TextInput
                            value={form.dueDate}
                            onChangeText={(text) => setForm((f) => ({ ...f, dueDate: text }))}
                            placeholder="YYYY-MM-DD (optional)"
                            placeholderTextColor="#a1a1aa"
                            keyboardType="numbers-and-punctuation"
                            className="bg-zinc-900 rounded-xl px-4 py-3 text-zinc-100 text-base mb-6"
                        />

                        {/* Actions */}
                        <View className="flex-row gap-3">
                            <TouchableOpacity
                                onPress={onClose}
                                activeOpacity={0.7}
                                className="flex-1 py-3.5 rounded-2xl border border-zinc-700 items-center"
                            >
                                <Text className="text-zinc-200 font-semibold text-base">
                                    Cancel
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                onPress={handleSubmit}
                                activeOpacity={0.7}
                                className="flex-1 py-3.5 rounded-2xl bg-indigo-600 items-center"
                            >
                                <Text className="text-white font-semibold text-base">
                                    {editingTodo ? "Save" : "Add Todo"}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </ScrollView>
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
}
