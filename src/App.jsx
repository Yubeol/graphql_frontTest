import { useState } from 'react';
import {
  useAllGetEmployees,
  usePostEmployee,
  usePutEmployee,
  useDeleteEmployee,
} from './graphql/employee/useEmployee';
import './App.css';

function App() {
  const { data: employees, isLoading, error, refetch } = useAllGetEmployees();
  const { mutateAsync: createEmployee } = usePostEmployee();
  const { mutateAsync: updateEmployee } = usePutEmployee();
  const { mutateAsync: deleteEmployee } = useDeleteEmployee();

  const [form, setForm] = useState({
    name: '',
    email: '',
    job: '',
    pay: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    await createEmployee({
      name: form.name,
      email: form.email,
      job: form.job,
      pay: parseInt(form.pay, 10),
    });
    setForm({ name: '', email: '', job: '', pay: '' });
    refetch();
  };

  const handleUpdate = async (emp) => {
    const newJob = prompt('새 직무를 입력하세요', emp.job);
    if (!newJob) return;
    await updateEmployee({
      id: emp.id,
      name: emp.name,
      email: emp.email,
      job: newJob,
      pay: emp.pay,
    });
    refetch();
  };

  const handleDelete = async (id) => {
    await deleteEmployee(id);
    refetch();
  };

  if (isLoading) return <p>로딩중...</p>;
  if (error) return <p>에러: {error.message}</p>;

  return (
      <section id="center">
        <h1>직원 관리</h1>

        <form onSubmit={handleCreate}>
          <input
              name="name"
              placeholder="이름"
              value={form.name}
              onChange={handleChange}
              required
          />
          <input
              name="email"
              placeholder="이메일"
              value={form.email}
              onChange={handleChange}
              required
          />
          <input
              name="job"
              placeholder="직무"
              value={form.job}
              onChange={handleChange}
              required
          />
          <input
              name="pay"
              type="number"
              placeholder="급여"
              value={form.pay}
              onChange={handleChange}
              required
          />
          <button type="submit">직원 추가</button>
        </form>

        <ul>
          {employees.map((emp) => (
              <li key={emp.id}>
                {emp.name} - {emp.email} - {emp.job} -{' '}
                {emp.pay.toLocaleString()}원
                <button onClick={() => handleUpdate(emp)}>수정</button>
                <button onClick={() => handleDelete(emp.id)}>삭제</button>
              </li>
          ))}
        </ul>
      </section>
  );
}

export default App;