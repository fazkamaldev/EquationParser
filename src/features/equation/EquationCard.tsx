import { useState } from 'react';
import type { ParserOutput } from '../../types';
import { hasError, hasOutput, titleCase } from '../../utils';
import { parse } from '../../lib/parserFn';

export const EquationCard = () => {
  // hooks
  const [text, setText] = useState<string>('');
  const [result, setResult] = useState<boolean>(false);
  const [more, setMore] = useState<boolean>(false);
  const [strLen, setStrLen] = useState<number>(100);
  //
  const [ret, setRet] = useState<ParserOutput | null>(null);

  // fn
  const onCancel = () => {
    setText('');
    setResult(false);
    setMore(false);
    setStrLen(100);
  };

  const onClickShowMore = () => {
    setMore((prev) => !prev);
    setStrLen((prev) => (prev === 100 ? 1000 : 100));
  };

  const onCalculate = () => {
    setResult(true);
    setRet(parse(text));
    console.log(parse(text));
    setMore(false);
    setStrLen(100);

    // console.log(parse(text));
  };

  const onChange = (event: React.ChangeEvent<HTMLInputElement>) =>
    setText(event.target.value);
  return (
    <div className="">
      <div className="card-body">
        <div className="mb-3">
          <label htmlFor="equation-input" className="form-label">
            Enter equation
          </label>
          <input
            id="equation-input"
            type="text"
            className="form-control"
            placeholder="e.g. 2 + 3 * 4"
            value={text}
            onChange={onChange}
          />
        </div>
        <div className="d-flex flex-wrap gap-2">
          <button
            type="button"
            className="btn btn-primary"
            onClick={onCalculate}
          >
            Parse
          </button>
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={onCancel}
          >
            Clear
          </button>
        </div>

        {result && (
          <div className="mt-4 p-3 bg-light rounded border">
            {ret && hasOutput(ret) && (
              <>
                <h2 className="card-title h4 mb-3">Output</h2>
                <span className={`badge text-bg-secondary `}>
                  {titleCase(String(ret?.output))}
                </span>
                <code className="d-block mt-2 p-2 bg-white rounded border">
                  {JSON.stringify(ret?.ast, null, 2)}
                </code>
              </>
            )}

            {ret && hasError(ret) && (
              <>
                <h5 className="text-danger">Error:</h5>
                <p className=" mb-0">
                  <span className="pe-2">
                    Error: {ret.error?.message.substring(0, strLen)}
                  </span>
                  <button
                    type="button"
                    onClick={onClickShowMore}
                    className="btn btn-link p-0 m-0"
                  >
                    <small>{more ? 'Less' : 'More'}</small>
                  </button>
                </p>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
