import { useActionState, useState } from 'react';
import { explain } from '../../actions';
import CodeExplanation from '../CodeExplanation';
import Error from '../Error';

const CodeExplainForm = () => {
  const [formState, formAction, isPending] = useActionState(explain, null);
  const [codeValue, setCodeValue] = useState('');
  return (
    <div className="w-full max-w-6xl p-6 rounded-2xl shadow-lg">
      <form action={formAction}>
        <label htmlFor="language" className="block mb-2 font-semibold">
          Language:
        </label>
        <select
          name="language"
          id="language"
          className="border rounded-lg p-2 w-full mb-4 bg-transparent"
        >
          <option value="javascript">JavaScript</option>
          <option value="java">Java</option>
          <option value="python">Python</option>
          <option value="typeScript">TypeScript</option>
        </select>
        <textarea
          name="code"
          id="code"
          value={codeValue}
          onChange={(e) => setCodeValue(e.target.value)}
          placeholder="Please, paste some code here..."
          className="border rounded-lg w-full p-3 font-mono text-sm bg-transparent min-h-[150px]"
        />
        <button
          type="submit"
          disabled={isPending}
          className="text-xl px-6 mt-4 py-2 rounded-md bg-purple-700 font-semibold transition hover:bg-purple-800 text-white cursor-pointer disabled:opacity-50"
        >
          {isPending ? 'Explaining...' : 'Explain Code'}
        </button>
      </form>
      {isPending ? (
        <p className="bg-gray-300 my-3 w-64 p-2 rounded-sm">Thinking...</p>
      ) : formState?.success ? (
        <CodeExplanation explanation={formState?.data.explanation} />
      ) : (
        formState?.success === false && <Error error={formState?.error} />
      )}
    </div>
  );
};
export default CodeExplainForm;
