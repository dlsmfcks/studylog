import { useState } from 'react';

export default function StudyForm({
  initialValues,
  onSubmit,
  submitting,
  submitLabel
}) {

  // 폼 입력 상태
  const [form, setForm] = useState({
    title: '',
    category: '전공',
    description: '',
    due_date: '',
    status: '예정',
    ...initialValues
  });

  // 유효성 검사 에러 상태
  const [errors, setErrors] = useState({});

  // 입력값이 변경되면 상태 갱신
  function handleChange(e) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: ''
    }));
  }

  // 폼 제출 및 유효성 검사
  function handleSubmit(e) {
    e.preventDefault();

    if (submitting) return;

    const newErrors = {};

    if (!form.title.trim()) {
      newErrors.title = '학습 제목을 입력해주세요.';
    }

    if (!form.description.trim()) {
      newErrors.description = '학습 내용을 입력해주세요.';
    }

    if (!form.due_date) {
      newErrors.due_date = '목표일을 선택해주세요.';
    }

    setErrors(newErrors);

    // 에러가 있으면 제출 중단
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    // 부모 컴포넌트에 입력 데이터 전달
    onSubmit({
      title: form.title.trim(),
      category: form.category,
      description: form.description.trim(),
      due_date: form.due_date,
      status: form.status
    });
  }

  return (
    <form
      className="study-form"
      onSubmit={handleSubmit}
      noValidate
    >

      <label htmlFor="title">학습 제목</label>
      <input
        id="title"
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="학습 제목을 입력하세요"
      />
      {errors.title && (
        <span className="field-error">{errors.title}</span>
      )}

      <label htmlFor="category">학습 분류</label>
      <select
        id="category"
        name="category"
        value={form.category}
        onChange={handleChange}
      >
        <option value="전공">전공</option>
        <option value="자격증">자격증</option>
        <option value="어학">어학</option>
        <option value="기타">기타</option>
      </select>

      <label htmlFor="description">학습 내용</label>
      <textarea
        id="description"
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="세부 학습 내용을 입력하세요"
        rows={5}
      />
      {errors.description && (
        <span className="field-error">
          {errors.description}
        </span>
      )}

      <label htmlFor="due_date">학습 목표일</label>
      <input
        id="due_date"
        type="date"
        name="due_date"
        value={form.due_date}
        onChange={handleChange}
      />
      {errors.due_date && (
        <span className="field-error">{errors.due_date}</span>
      )}

      <label htmlFor="status">학습 상태</label>
      <select
        id="status"
        name="status"
        value={form.status}
        onChange={handleChange}
      >
        <option value="예정">예정</option>
        <option value="진행 중">진행 중</option>
        <option value="완료">완료</option>
      </select>

      <button type="submit" disabled={submitting}>
        {submitting ? '저장 중...' : submitLabel}
      </button>

    </form>
  );
}