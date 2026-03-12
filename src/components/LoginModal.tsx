import React, { useState } from 'react';
import { Modal, Button, Input, Typography, message } from 'antd';
import { ArrowLeftOutlined, TrophyFilled } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import '../styles/LoginModal.css';

const { Title, Text } = Typography;

interface LoginModalProps {
    isOpen: boolean;
    onClose: () => void;
    redirectUrl?: string | null;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, redirectUrl = '/app/dashboard' }) => {
    const [step, setStep] = useState<1 | 2>(1);
    const [loading, setLoading] = useState(false);
    const [mobile, setMobile] = useState('');
    const [otp, setOtp] = useState('');
    const navigate = useNavigate();

    const handleSendOtp = () => {
        if (!mobile || mobile.length < 10) {
            message.error('Please enter a valid mobile number');
            return;
        }
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            setStep(2);
            message.success('OTP sent to your mobile number');
        }, 1000);
    };

    const handleVerifyOtp = () => {
        if (!otp || otp.length !== 4) {
            message.error('Please enter a valid 4-digit OTP');
            return;
        }
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            message.success('Login Successful!');

            // Set simple persistence
            localStorage.setItem('isAuthenticated', 'true');
            const mockUser = {
                id: mobile,
                name: 'Sports Enthusiast',
                email: `${mobile}@grsports.com`,
                phone: mobile
            };
            localStorage.setItem('user', JSON.stringify(mockUser));

            onClose();
            // Admin backdoor for demo
            if (mobile === '9999999999') {
                navigate('/admin/dashboard');
            } else {
                navigate(redirectUrl || '/app/dashboard');
            }
        }, 1000);
    };

    const resetFlow = () => {
        setStep(1);
        setMobile('');
        setOtp('');
        onClose();
    };

    return (
        <Modal
            open={isOpen}
            onCancel={resetFlow}
            footer={null}
            closeIcon={null}
            centered
            className="login-popup-modal"
            width={450}
        >
            <div className="login-modal-body">
                <div className="login-back-arrow" onClick={step === 1 ? resetFlow : () => setStep(1)}>
                    <ArrowLeftOutlined />
                </div>

                <div className="brand-logo-container">
                    {/* Using Trophy Icon as placeholder for Blinkit-like brand logo */}
                    <TrophyFilled className="brand-logo-icon" />
                </div>

                <Title level={3} className="login-title-main">
                    {step === 1 ? "GRSport is the best in Vizag" : "OTP Verification"}
                </Title>
                <Text className="login-subtitle-main">
                    {step === 1 ? "Log in or Sign up" : `Enter the OTP sent to +91 ${mobile}`}
                </Text>

                {step === 1 ? (
                    <>
                        <div className="login-input-group">
                            <span className="prefix-text">+91</span>
                            <Input
                                placeholder="90000 00000"
                                bordered={false}
                                maxLength={10}
                                value={mobile}
                                onChange={(e) => {
                                    const val = e.target.value.replace(/\D/g, '');
                                    setMobile(val);
                                }}
                                onPressEnter={handleSendOtp}
                                className="custom-clean-input"
                                autoFocus
                            />
                        </div>

                        <Button
                            type="primary"
                            block
                            loading={loading}
                            onClick={handleSendOtp}
                            disabled={!mobile}
                            className="login-continue-btn"
                        >
                            Continue
                        </Button>
                    </>
                ) : (
                    <>
                        <div className="otp-container">
                            <Input.OTP
                                length={4}
                                value={otp}
                                onChange={setOtp}
                                size="large"
                                className="custom-otp-input"
                            />
                        </div>

                        <Button
                            type="primary"
                            block
                            loading={loading}
                            onClick={handleVerifyOtp}
                            disabled={otp.length !== 4}
                            className="login-continue-btn"
                        >
                            Verify & Proceed
                        </Button>
                    </>
                )}

                <div className="login-legal-footer">
                    By continuing, you agree to our <span className="legal-link">Terms of service</span> & <span className="legal-link">Privacy policy</span>
                </div>
            </div>
        </Modal>
    );
};

export default LoginModal;
