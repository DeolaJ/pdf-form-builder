import React, { useEffect, useRef } from "react";
import styled from "@emotion/styled";
import { ToastContainer, Slide, toast } from "react-toastify";
import useOnlineStatus from "../hooks/use-online-status";

// react-toastify ships its own stylesheet; only the brand colours and the
// offset below the sticky header are customised here.
const ToastContainerWrapper = styled.div`
	--toastify-color-success: #43359b;
	--toastify-color-error: #e74c3c;
	--toastify-icon-color-success: #43359b;
	--toastify-color-progress-success: rgba(67, 53, 155, 0.85);
	--toastify-color-progress-error: rgba(231, 76, 60, 0.85);
	--toastify-text-color-light: #43359b;
	--toastify-toast-top: 8rem;
	--toastify-font-family: inherit;

	.Toastify__toast {
		font-size: 0.875rem;
	}
`;

const Notifications = () => {
	const online = useOnlineStatus();
	const wasOffline = useRef(false);

	useEffect(() => {
		if (online) {
			if (wasOffline.current) {
				toast.dismiss("offline");
				toast.success("You are back online", { toastId: "back-online" });
			}
			wasOffline.current = false;
		} else {
			wasOffline.current = true;
			toast.dismiss("back-online");
			toast.error(
				"You are offline currently. Please check your internet connection.",
				{ autoClose: 4000, toastId: "offline" }
			);
		}
	}, [online]);

	return (
		<ToastContainerWrapper>
			<ToastContainer autoClose={2500} transition={Slide} />
		</ToastContainerWrapper>
	);
};

export default Notifications;
