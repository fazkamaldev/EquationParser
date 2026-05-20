import { useAppDispatch, useAppSelector } from '../../store/hooks.ts';
import {
  decrement,
  increment,
  incrementByAmount,
} from './counterSlice.ts';

export function Counter() {
  const count = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();

  return (
    <div className="card">
      <div className="card-body text-center">
        <h2 className="card-title h4">Counter</h2>
        <p className="display-4 mb-4">{count}</p>
        <div className="d-flex flex-wrap gap-2 justify-content-center">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => dispatch(increment())}
          >
            +1
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => dispatch(decrement())}
          >
            −1
          </button>
          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={() => dispatch(incrementByAmount(5))}
          >
            +5
          </button>
        </div>
      </div>
    </div>
  );
}
