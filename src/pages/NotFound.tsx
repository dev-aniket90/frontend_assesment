import { Button, Result } from "antd";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
    const navigate = useNavigate();

    return (
        <div className="flex items-center justify-center h-full min-h-[80vh]">
            <Result
                status="404"
                title="404"
                subTitle="Sorry, the page you visited does not exist."
                extra={
                    <Button type="primary" className="bg-[#9747FF] hover:bg-[#8236E0]" onClick={() => navigate("/")}>
                        Back Home
                    </Button>
                }
            />
        </div>
    );
};

export default NotFound;
