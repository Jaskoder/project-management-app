import { Toast } from "@/hooks/toast"

type Props = {
    toast : Toast
}

export default function ToastContainer({toast} : Props) {
    return (
        <div className="absolute mx-auto top-10 bg-surface-high p-4 rounded-2xl">
            <p>{toast.title}</p>
            <p>{toast.message}</p>
        </div>
    )
}