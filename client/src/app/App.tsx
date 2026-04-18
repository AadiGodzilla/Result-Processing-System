import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomePage from "../pages/HomePage";
import MainLayout from "../layouts/MainLayout";
import LoginPage from "../pages/LoginPage";
import ResultPage from "../pages/ResultPage";
import AdminLayout from "../layouts/AdminLayout";
import AdminDashboard from "../pages/Admin/AdminDashboard";
import AdminStudent from "../pages/Admin/Student/AdminStudent";
import { StudentProvider } from "../contexts/StudentContext";
import StudentUpdateForm from "../pages/Admin/Student/StudentUpdateForm";
import StudentAddForm from "../pages/Admin/Student/StudentAddForm";
import { StudentListProvider } from "../contexts/StudentListContext";
import AdminSubject from "../pages/Admin/Subject/AdminSubject";
import SubjectForm from "../pages/Admin/Subject/SubjectForm";
import {
    SubjectListContext,
    SubjectListProvider,
} from "../contexts/SubjectListContext";
import StudentResult from "../pages/Admin/Result/StudentResult";
import { ResultContext, ResultProvider } from "../contexts/ResultContext";
import AddResultForm from "../pages/Admin/Result/AddResult";
import { UserProvider } from "../contexts/UserContext";

export default function App() {
    return (
        <>
            <UserProvider>
                <ResultProvider>
                    <SubjectListProvider>
                        <StudentListProvider>
                            <StudentProvider>
                                <BrowserRouter>
                                    <Routes>
                                        <Route path="/" Component={MainLayout}>
                                            <Route index Component={HomePage} />
                                            <Route
                                                path="/result"
                                                Component={ResultPage}
                                            />
                                        </Route>
                                        <Route
                                            path="/admin"
                                            Component={AdminLayout}
                                        >
                                            <Route
                                                index
                                                Component={AdminDashboard}
                                            />
                                            <Route path="students">
                                                <Route
                                                    index
                                                    Component={AdminStudent}
                                                />
                                                <Route
                                                    path="add"
                                                    Component={StudentAddForm}
                                                />
                                                <Route
                                                    path="update"
                                                    Component={
                                                        StudentUpdateForm
                                                    }
                                                />
                                                <Route
                                                    path="result"
                                                    Component={StudentResult}
                                                />
                                            </Route>
                                            <Route path="subjects">
                                                <Route
                                                    index
                                                    Component={AdminSubject}
                                                />
                                                <Route
                                                    path="add"
                                                    Component={SubjectForm}
                                                />
                                                <Route
                                                    path="update"
                                                    Component={
                                                        StudentUpdateForm
                                                    }
                                                />
                                            </Route>
                                            <Route
                                                path="result"
                                                Component={AddResultForm}
                                            />
                                        </Route>
                                        <Route
                                            path="/login"
                                            Component={LoginPage}
                                        />
                                    </Routes>
                                </BrowserRouter>
                            </StudentProvider>
                        </StudentListProvider>
                    </SubjectListProvider>
                </ResultProvider>
            </UserProvider>
        </>
    );
}
