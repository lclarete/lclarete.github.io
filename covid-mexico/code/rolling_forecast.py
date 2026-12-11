"""Python reconstruction of the rolling forecasts originally calculated in JavaScript.
Inputs are the published monthly surveillance counts, not raw verified records.
"""
import math
import statistics as st
import csv
from pathlib import Path

HISTORY = [1934,2676,1227,664,519,777,3166,2042,684,212,112,111,185,344,744,1566,1327,1112,572,406,482,286,148,110]
OBSERVED = [124,83,53,34,64,364,996,743,518,208,76]

def damped(h, weight):
    return h[-1]*math.exp(weight*max(-math.log(2),min(math.log(2),math.log((h[-1]+1)/(h[-2]+1)))))

def ewma(h):
    s=h[0]
    for v in h[1:]:
        s=.8*v+.2*s
    return s

MODELS = {
    "Persistence": lambda h:h[-1],
    "Trailing 3-month mean": lambda h:st.mean(h[-3:]),
    "Damped local trend": lambda h:damped(h,.5),
    "Seasonal naive": lambda h:h[-12],
    "Equal-weight ensemble": lambda h:.5*h[-1]+.5*h[-12],
    "Damped trend (0.25)": lambda h:damped(h,.25),
    "Additive damped trend": lambda h:max(0,h[-1]+.25*(h[-1]-h[-2])),
    "Adaptive level": ewma,
    "Local median": lambda h:st.median(h[-3:]),
    "Mean-reverting trend": lambda h:max(0,.85*h[-1]+.15*st.mean(h[-6:])+.25*(h[-1]-h[-2])),
}

def evaluate(train, test, model):
    p=[model(train+test[:i]) for i in range(len(test))]
    errors=[abs(a-b) for a,b in zip(p,test)]
    return p,st.mean(errors),100*sum(errors)/sum(test)

def main():
    for name, model in MODELS.items():
        _,mae25,wape25=evaluate(HISTORY[:12],HISTORY[12:],model)
        _,mae26,wape26=evaluate(HISTORY,OBSERVED,model)
        print(name,round(mae25,2),round(wape25,2),round(mae26,2),round(wape26,2))
    p,mae,wape=evaluate(HISTORY,OBSERVED,MODELS["Mean-reverting trend"])
    assert abs(mae-163.12954545454548)<1e-8
    with Path("rolling_forecasts.csv").open("w",newline="") as f:
        w=csv.writer(f)
        w.writerow(["month","observed",*MODELS])
        for i,v in enumerate(OBSERVED):
            w.writerow([f"2026-{i+1:02}",v,*[m(HISTORY+OBSERVED[:i]) for m in MODELS.values()]])

if __name__=="__main__":
    main()
