import Button from "@/components/uis/button";
import { useSearchParams } from "react-router-dom";
import { Input } from "@/components/uis/input";
import { PlusIcon } from "lucide-react";
import { useGlobalMemberStore } from "../store/global.store";
import { AddMemberForm } from "../components/forms";
import { useEffect, useState } from "react";
import { useLocationState } from "../hooks/uselocstate.hook";
import { useConfirmable } from "@/store/confirm.store";

export default function MembersDashboard() {

    const { title, description } = useGlobalMemberStore();
    const { activate, hide, isAddBoxActive } = useLocationState();
    const onCancel = useConfirmable(
        {
            type: "warning",
            title: "Cancel operation ?",
            message: "Cancelling this operation will cancel...",
        },
        () => hide(),
        () => { }
    );

    return (
        <div className="relative">
            <div className="header flex items-center justify-between p-4">
                <div>
                    <h3 className="vr-deco flex text-xl font-semibold">{title}</h3>
                    <p className="text-sm text-muted">{description}</p>
                </div>
                <div className="flex gap-2">
                    <div className="border-r border-r-line px-4">
                        <Input type="text" placeholder="Search in members" />
                    </div>
                    <div>
                        <Button styleType="primary" className="flex items-center justify-start gap-1" onClick={activate}>
                            <PlusIcon />
                            <span>New member</span>
                        </Button>
                    </div>
                </div>
            </div>
            {
                isAddBoxActive && (
                    <div className="">
                        <AddMemberForm onCancel={onCancel} />
                    </div>
                )
            }
        </div>
    )
}