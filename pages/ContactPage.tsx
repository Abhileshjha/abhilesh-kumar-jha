
import React, { useState } from 'react';
import { PhoneIcon, EnvelopeIcon, MapPinIcon } from '../components/icons';

const ContactInfoItem: React.FC<{ icon: React.ElementType, title: string, value: string, href?: string }> = ({ icon: Icon, title, value, href }) => {
    const content = href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors">{value}</a>
    ) : (
        <span>{value}</span>
    );

    return (
        <div className="flex items-start">
            <div className="flex-shrink-0">
                 <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center">
                    <Icon className="w-6 h-6 text-emerald-400" />
                </div>
            </div>
            <div className="ml-4">
                <p className="text-lg font-semibold text-white">{title}</p>
                <p className="text-zinc-400">{content}</p>
            </div>
        </div>
    );
};


const ContactPage: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });
    const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
    const [statusMessage, setStatusMessage] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');
        setStatusMessage('');

        try {
            const response = await fetch('http://localhost:3001/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (data.success) {
                setStatus('success');
                setStatusMessage('Message sent successfully! I will get back to you soon.');
                setFormData({ name: '', email: '', phone: '', message: '' });
            } else {
                setStatus('error');
                setStatusMessage(data.message || 'Failed to send message. Please try again.');
            }
        } catch (error) {
            setStatus('error');
            setStatusMessage('Failed to send message. Please make sure the backend server is running.');
            console.error('Error:', error);
        }
    };
    return (
        <div className="container mx-auto px-4 py-16">
            <div className="text-center mb-16 animate-fade-in-up">
                <h1 className="text-4xl md:text-5xl font-black text-white">Get In Touch</h1>
                <p className="text-lg text-emerald-400 mt-2">Have a project in mind? I'd love to hear from you.</p>
                <div className="w-24 h-1 bg-emerald-500 mx-auto mt-4"></div>
            </div>

            <div className="grid lg:grid-cols-2 gap-16 items-start">
                {/* Contact Info */}
                <div className="space-y-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                    <ContactInfoItem icon={PhoneIcon} title="Phone" value="+91-8766350093" href="tel:+918766350093" />
                    <ContactInfoItem icon={EnvelopeIcon} title="Email" value="abhileshjha02@gmail.com" href="mailto:abhileshjha02@gmail.com" />
                    <ContactInfoItem icon={MapPinIcon} title="Office" value="Vision Space, 4th Floor, Knowledge Park 3, Greater Noida, Uttar Pradesh, 201310" />
                </div>

                {/* Contact Form */}
                <div className="bg-zinc-800 p-8 rounded-lg border border-zinc-700 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block mb-2 text-sm font-medium text-zinc-300">Your Name</label>
                            <input 
                                type="text" 
                                name="name" 
                                id="name" 
                                value={formData.name}
                                onChange={handleChange}
                                className="bg-zinc-700 border border-zinc-600 text-white text-sm rounded-lg focus:ring-emerald-500 focus:border-emerald-500 block w-full p-2.5" 
                                placeholder="John Doe" 
                                required 
                            />
                        </div>
                        <div>
                            <label htmlFor="email" className="block mb-2 text-sm font-medium text-zinc-300">Your Email</label>
                            <input 
                                type="email" 
                                name="email" 
                                id="email" 
                                value={formData.email}
                                onChange={handleChange}
                                className="bg-zinc-700 border border-zinc-600 text-white text-sm rounded-lg focus:ring-emerald-500 focus:border-emerald-500 block w-full p-2.5" 
                                placeholder="name@company.com" 
                                required 
                            />
                        </div>
                        <div>
                            <label htmlFor="phone" className="block mb-2 text-sm font-medium text-zinc-300">Mobile Number</label>
                            <input 
                                type="tel" 
                                name="phone" 
                                id="phone" 
                                value={formData.phone}
                                onChange={handleChange}
                                className="bg-zinc-700 border border-zinc-600 text-white text-sm rounded-lg focus:ring-emerald-500 focus:border-emerald-500 block w-full p-2.5" 
                                placeholder="+91-1234567890" 
                            />
                        </div>
                        <div>
                            <label htmlFor="message" className="block mb-2 text-sm font-medium text-zinc-300">Your Message</label>
                            <textarea 
                                name="message" 
                                id="message" 
                                rows={6} 
                                value={formData.message}
                                onChange={handleChange}
                                className="bg-zinc-700 border border-zinc-600 text-white text-sm rounded-lg focus:ring-emerald-500 focus:border-emerald-500 block w-full p-2.5" 
                                placeholder="Let's talk about..." 
                                required
                            ></textarea>
                        </div>
                        
                        {status === 'success' && (
                            <div className="p-4 bg-emerald-900/30 border border-emerald-600 rounded-lg text-emerald-400">
                                {statusMessage}
                            </div>
                        )}
                        
                        {status === 'error' && (
                            <div className="p-4 bg-red-900/30 border border-red-600 rounded-lg text-red-400">
                                {statusMessage}
                            </div>
                        )}
                        
                        <button 
                            type="submit" 
                            disabled={status === 'sending'}
                            className="w-full text-white bg-emerald-600 hover:bg-emerald-700 focus:ring-4 focus:outline-none focus:ring-emerald-800 font-medium rounded-lg text-sm px-5 py-3 text-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {status === 'sending' ? 'Sending...' : 'Send Message'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;