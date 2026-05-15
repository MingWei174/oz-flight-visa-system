import React, { useState, useEffect, useMemo } from 'react';
import {
    Plane,
    FileCheck,
    CalendarDays,
    Bell,
    ShieldCheck,
    TrendingDown,
    TrendingUp,
    CheckCircle2,
    Circle,
    AlertCircle,
    DollarSign,
    Info,
    User
} from 'lucide-react';

export default function App() {
    // --- State Management ---

    // 1. 出發日期與倒數計時
    const departureDate = new Date('2024-07-03T00:00:00'); // 模擬企劃書中的 7/3 出發
    const [daysLeft, setDaysLeft] = useState(0);

    useEffect(() => {
        // 計算距離出發還剩幾天 (這裡為了展示，固定一個基準日，實務上會用 new Date())
        const today = new Date('2024-05-15T00:00:00');
        const diffTime = Math.abs(departureDate - today);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        setDaysLeft(diffDays);
    }, []);

    // 2. 簽證與文件進度清單 (對應「互動式簽證文件清單」)
    const [tasks, setTasks] = useState([
        { id: 'coe', title: '取得學校正式入學許可 (CoE)', completed: true, category: 'school' },
        { id: 'passport', title: '確認護照效期 (需大於6個月)', completed: true, category: 'doc' },
        { id: 'oshc', title: '購買 OSHC 海外學生健康保險', completed: false, category: 'insurance', showAd: true },
        { id: 'visa_apply', title: '送出 Subclass 500 學生簽證申請', completed: false, category: 'visa' },
        { id: 'health', title: '完成簽證體檢 (醫院預約)', completed: false, category: 'visa' },
        { id: 'biometrics', title: '完成生物辨識 (指紋與拍照)', completed: false, category: 'visa' },
    ]);

    const toggleTask = (id) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    };

    const progressPercentage = useMemo(() => {
        const completed = tasks.filter(t => t.completed).length;
        return Math.round((completed / tasks.length) * 100);
    }, [tasks]);

    // 3. 機票比價追蹤 (對應「一鍵式比價地圖」)
    const [targetBudget, setTargetBudget] = useState(25000);
    const [flights] = useState([
        { id: 1, airline: '中華航空', route: 'TPE ✈️ SYD', type: '直飛', price: 28500, trend: 'up', lastUpdated: '1小時前' },
        { id: 2, airline: '國泰航空', route: 'TPE ✈️ HKG ✈️ SYD', type: '轉機', price: 23200, trend: 'down', lastUpdated: '30分鐘前' },
        { id: 3, airline: '酷航 (Scoot)', route: 'TPE ✈️ SIN ✈️ SYD', type: '廉航/轉機', price: 18900, trend: 'down', lastUpdated: '10分鐘前' },
    ]);

    const recommendedFlight = flights.reduce((prev, curr) => prev.price < curr.price ? prev : curr);

    // --- UI Components ---

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-800">

            {/* 頂部導航列 */}
            <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-10">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <Plane className="h-6 w-6 text-blue-600 transform -rotate-45" />
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-teal-500">
                            Aussie Bound Planner
                        </span>
                    </div>
                    <div className="flex items-center space-x-4">
                        <button className="text-slate-500 hover:text-blue-600 relative">
                            <Bell className="h-5 w-5" />
                            <span className="absolute top-0 right-0 h-2 w-2 bg-red-500 rounded-full"></span>
                        </button>
                        <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-bold">
                            <User className="h-5 w-5" />
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">

                {/* 歡迎與倒數計時區塊 (出國倒數任務導航) */}
                <section className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
                    <div className="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4">
                        <Plane className="h-64 w-64" />
                    </div>
                    <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold mb-2">準備好前往澳洲了嗎？</h1>
                            <p className="text-blue-100 mb-4 md:mb-0">
                                你的專屬留學導航已啟動。預計出發日：2024年7月3日
                            </p>
                        </div>
                        <div className="bg-white/20 backdrop-blur-md rounded-xl p-4 flex items-center space-x-4 border border-white/30">
                            <div className="p-3 bg-white/20 rounded-lg">
                                <CalendarDays className="h-8 w-8 text-white" />
                            </div>
                            <div>
                                <p className="text-sm text-blue-100 uppercase tracking-wider font-semibold">距離出發還剩</p>
                                <div className="flex items-baseline space-x-1">
                                    <span className="text-4xl font-extrabold">{daysLeft}</span>
                                    <span className="text-lg">天</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                    {/* 左欄：機票比價追蹤 (一鍵式比價地圖) */}
                    <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
                        <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                            <div className="flex items-center space-x-2">
                                <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                                    <Plane className="h-5 w-5" />
                                </div>
                                <h2 className="text-lg font-bold">自動機票價格追蹤</h2>
                            </div>
                            <div className="text-sm text-slate-500 flex items-center">
                                <AlertCircle className="h-4 w-4 mr-1" /> 自動更新中
                            </div>
                        </div>

                        <div className="p-5 flex-grow space-y-4">
                            <div className="flex items-center justify-between bg-slate-50 p-4 rounded-xl border border-slate-100">
                                <div>
                                    <p className="text-sm text-slate-500 mb-1">你的目標預算 (TWD)</p>
                                    <div className="flex items-center space-x-2">
                                        <DollarSign className="h-5 w-5 text-slate-400" />
                                        <input
                                            type="number"
                                            value={targetBudget}
                                            onChange={(e) => setTargetBudget(Number(e.target.value))}
                                            className="text-xl font-bold bg-transparent outline-none w-24 border-b border-dashed border-slate-300 focus:border-blue-500"
                                        />
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm text-slate-500 mb-1">系統建議</p>
                                    {recommendedFlight.price <= targetBudget ? (
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                            有符合預算的機票！建議購買
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                                            建議再觀望一下
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-3">
                                {flights.map((flight) => (
                                    <div key={flight.id} className={`p-4 rounded-xl border flex items-center justify-between transition-all ${flight.price <= targetBudget ? 'border-green-300 bg-green-50' : 'border-slate-200 hover:border-blue-300'}`}>
                                        <div>
                                            <div className="flex items-center space-x-2 mb-1">
                                                <span className="font-bold text-slate-800">{flight.airline}</span>
                                                <span className="text-xs px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">{flight.type}</span>
                                            </div>
                                            <div className="text-sm text-slate-500">{flight.route}</div>
                                        </div>
                                        <div className="text-right">
                                            <div className="flex items-center justify-end space-x-1 mb-1">
                                                {flight.trend === 'down' ? (
                                                    <TrendingDown className="h-4 w-4 text-green-500" />
                                                ) : (
                                                    <TrendingUp className="h-4 w-4 text-red-500" />
                                                )}
                                                <span className={`text-lg font-bold ${flight.price <= targetBudget ? 'text-green-700' : 'text-slate-800'}`}>
                                                    ${flight.price.toLocaleString()}
                                                </span>
                                            </div>
                                            <div className="text-xs text-slate-400">更新於 {flight.lastUpdated}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="p-4 bg-slate-50 border-t border-slate-100">
                            <button className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
                                前往一鍵比價地圖
                            </button>
                        </div>
                    </section>

                    {/* 右欄：簽證與文件準備 (簽證流程進度條) */}
                    <section className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col">
                        <div className="p-5 border-b border-slate-100 bg-slate-50/50">
                            <div className="flex justify-between items-center mb-4">
                                <div className="flex items-center space-x-2">
                                    <div className="bg-teal-100 p-2 rounded-lg text-teal-600">
                                        <FileCheck className="h-5 w-5" />
                                    </div>
                                    <h2 className="text-lg font-bold">簽證與文件進度</h2>
                                </div>
                                <span className="text-2xl font-bold text-teal-600">{progressPercentage}%</span>
                            </div>
                            {/* 進度條 */}
                            <div className="w-full bg-slate-200 rounded-full h-2.5 mb-1">
                                <div
                                    className="bg-teal-500 h-2.5 rounded-full transition-all duration-500 ease-in-out"
                                    style={{ width: `${progressPercentage}%` }}
                                ></div>
                            </div>
                            <p className="text-xs text-slate-500 mt-2 text-right">目標：出發前達成 100% 備齊率</p>
                        </div>

                        <div className="p-5 flex-grow space-y-1">
                            {tasks.map((task) => (
                                <div key={task.id} className="flex flex-col">
                                    <div
                                        className="flex items-center p-3 hover:bg-slate-50 rounded-lg cursor-pointer group transition-colors"
                                        onClick={() => toggleTask(task.id)}
                                    >
                                        <button className="flex-shrink-0 mr-3 text-slate-400 group-hover:text-teal-500 focus:outline-none">
                                            {task.completed ? (
                                                <CheckCircle2 className="h-6 w-6 text-teal-500" />
                                            ) : (
                                                <Circle className="h-6 w-6" />
                                            )}
                                        </button>
                                        <span className={`text-sm md:text-base transition-all ${task.completed ? 'text-slate-400 line-through' : 'text-slate-700 font-medium'}`}>
                                            {task.title}
                                        </span>
                                    </div>

                                    {/* 商業置入情境 (對應企劃書第六部分：保險服務商) */}
                                    {task.showAd && !task.completed && (
                                        <div className="ml-10 mr-2 mb-2 p-3 bg-blue-50 border border-blue-100 rounded-lg flex items-start space-x-3">
                                            <ShieldCheck className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <p className="text-sm font-semibold text-blue-800">澳洲政府規定必備：OSHC 保險</p>
                                                <p className="text-xs text-blue-600 mt-1 mb-2">
                                                    專為留學生提供的專屬方案，最快 10 分鐘核保出單，不影響簽證申請進度。
                                                </p>
                                                <button className="text-xs font-medium bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700">
                                                    了解保險方案
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        <div className="p-4 bg-teal-50/50 border-t border-teal-100 flex items-start space-x-2">
                            <Info className="h-5 w-5 text-teal-600 flex-shrink-0" />
                            <p className="text-xs text-teal-800">
                                系統已根據 7/3 出發日倒推，建議最晚於 <span className="font-bold">5月20日</span> 完成送出簽證申請，以免耽誤行程。
                            </p>
                        </div>
                    </section>

                </div>
            </main>
        </div>
    );
}