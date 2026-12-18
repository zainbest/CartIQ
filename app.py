import streamlit as st
import pandas as pd
import joblib
from streamlit_option_menu import option_menu

st.set_page_config(page_title="ShopPredict AI", page_icon=":material/shopping_cart:", layout="wide", initial_sidebar_state="expanded")

def icon(name, size=20, color="currentColor"):
    return f'<i class="bi bi-{name}" style="font-size:{size}px;color:{color};line-height:1;"></i>'

def section_title(icon_name, title):
    st.markdown(f'<div class="section-title"><i class="bi bi-{icon_name}"></i> {title}</div>', unsafe_allow_html=True)

st.markdown("""<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
""", unsafe_allow_html=True)

st.markdown("""<style>
.stApp{background:radial-gradient(circle at 10% 10%,rgba(91,63,255,.13),transparent 28%),radial-gradient(circle at 90% 15%,rgba(0,198,255,.10),transparent 30%),#080b12;color:#f4f6ff}.block-container{max-width:1250px;padding-top:1.5rem;padding-bottom:3rem}section[data-testid="stSidebar"]{background:linear-gradient(180deg,#111525,#090c14);border-right:1px solid rgba(255,255,255,.08)}.hero{padding:38px 42px;border-radius:26px;background:linear-gradient(135deg,rgba(103,72,255,.30),rgba(35,145,255,.10));border:1px solid rgba(255,255,255,.10);box-shadow:0 22px 60px rgba(0,0,0,.30);margin-bottom:25px}.badge{display:inline-block;padding:7px 14px;border-radius:30px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.10);color:#bfc8ff;font-size:13px;margin-bottom:14px}.hero h1{margin:0;font-size:48px;line-height:1.08;font-weight:800;background:linear-gradient(90deg,#fff,#b5bdff,#71d9ff);-webkit-background-clip:text;-webkit-text-fill-color:transparent}.hero p{color:#b8bfd1;font-size:17px;line-height:1.7;max-width:820px}.section-title{font-size:28px;display:flex;align-items:center;gap:10px;font-weight:800;margin:25px 0 14px}.card{background:linear-gradient(145deg,rgba(27,31,49,.94),rgba(14,17,27,.94));border:1px solid rgba(255,255,255,.08);border-radius:18px;padding:20px;min-height:110px;box-shadow:0 12px 32px rgba(0,0,0,.20)}.card-title{font-size:17px;font-weight:750;color:#fff;margin-bottom:7px}.card-text{font-size:14px;color:#9fa8bf;line-height:1.6}div[data-baseweb="input"],div[data-baseweb="select"]{background:#151927!important;border-radius:12px!important;border:1px solid #2a3044!important}.stButton>button{width:100%;min-height:55px;border-radius:14px;border:none;background:linear-gradient(90deg,#6748ff,#358cff);color:white;font-size:16px;font-weight:750;box-shadow:0 10px 28px rgba(70,90,255,.22)}.result-card{padding:35px;border-radius:22px;text-align:center;background:linear-gradient(145deg,rgba(23,29,47,.98),rgba(12,16,27,.98));border:1px solid rgba(255,255,255,.10);box-shadow:0 20px 50px rgba(0,0,0,.30)}.result-purchase{border-color:rgba(57,224,145,.38);background:linear-gradient(145deg,rgba(20,65,54,.55),rgba(13,27,27,.85))}.result-no{border-color:rgba(255,100,130,.34);background:linear-gradient(145deg,rgba(74,31,45,.50),rgba(25,15,24,.88))}.result-icon{font-size:55px}.result-title{font-size:32px;font-weight:850;margin:8px 0}.probability{font-size:50px;font-weight:850;background:linear-gradient(90deg,#fff,#8dbaff);-webkit-background-clip:text;-webkit-text-fill-color:transparent}.info-box{background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.07);border-radius:15px;padding:17px;color:#aeb5c9;line-height:1.65}.footer{text-align:center;color:#697188;font-size:13px;padding-top:35px}.small-muted{color:#8f98ae;font-size:13px}
</style>""",unsafe_allow_html=True)

@st.cache_resource
def load_model(): return joblib.load("online_shoppers_model.pkl"),joblib.load("online_shoppers_scaler.pkl")
@st.cache_data
def load_data(): return pd.read_csv("online_shoppers_cleaned.csv")

try: model,scaler=load_model(); df=load_data()
except Exception as e: st.error("Required ML files could not be loaded."); st.code("online_shoppers_model.pkl\nonline_shoppers_scaler.pkl\nonline_shoppers_cleaned.csv"); st.exception(e); st.stop()

X_template=pd.get_dummies(df.drop("Revenue",axis=1),columns=["Month","VisitorType"],drop_first=True).astype(int)
feature_columns=X_template.columns.tolist()
try: results_df=pd.read_csv("model_comparison.csv")
except: results_df=None

with st.sidebar:
    st.markdown(f"<div style=\"text-align:center\"><div style=\"font-size:48px;color:#9b7cff\">{icon('cart3',48,'#9b7cff')}</div><h1>ShopPredict AI</h1><div class=\"small-muted\">Online Purchase Prediction</div></div>",unsafe_allow_html=True)
    st.divider()
    page = option_menu(
        menu_title=None,
        options=["Dashboard", "Make Prediction", "Model Performance", "About Project"],
        icons=["speedometer2", "magic", "bar-chart-line", "info-circle"],
        default_index=0,
        styles={
            "container": {"padding": "0!important", "background-color": "transparent"},
            "icon": {"font-size": "18px"},
            "nav-link": {"font-size": "15px", "text-align": "left", "margin": "5px 0", "padding": "12px 15px", "border-radius": "10px"},
            "nav-link-selected": {"background": "linear-gradient(135deg,#6748ff,#358cff)", "color": "white"}
        }
    )
    st.divider()
    st.markdown(f"<h3>{icon('cpu',18,'#9b7cff')} What it predicts</h3>", unsafe_allow_html=True)
    st.write("Whether an online shopping session is likely to result in a purchase.")
    st.caption("Python â€¢ Scikit-learn â€¢ Streamlit")

def hero(badge,title,text):
    st.markdown(f"<div class=\"hero\"><div class=\"badge\">{badge}</div><h1>{title}</h1><p>{text}</p></div>",unsafe_allow_html=True)

if page=="Dashboard":
    hero('<i class="bi bi-robot"></i> MACHINE LEARNING APPLICATION',"Online Shopping<br>Purchase Predictor","Analyze visitor browsing behavior and use a trained classification model to estimate whether the session is likely to result in a purchase.")
    c1,c2,c3,c4=st.columns(4); cards=[("<i class=\"bi bi-database\"></i> Dataset","Online Shoppers Purchasing Intention"),("<i class=\"bi bi-receipt\"></i> Sessions",f"{len(df):,} cleaned records"),("<i class=\"bi bi-bullseye\"></i> Target","Purchase / No Purchase"),("<i class=\"bi bi-cpu\"></i> Final Model",type(model).__name__)]
    for box,(t,x) in zip([c1,c2,c3,c4],cards):
        with box: st.markdown(f"<div class=\"card\"><div class=\"card-title\">{t}</div><div class=\"card-text\">{x}</div></div>",unsafe_allow_html=True)
    st.markdown('<div class="section-title"><i class="bi bi-bar-chart"></i> Dataset Overview</div>',unsafe_allow_html=True)
    p=int(df["Revenue"].sum()); n=len(df)-p; r=p/len(df)*100; a,b,c=st.columns(3); a.metric("Purchase Sessions",f"{p:,}"); b.metric("No-Purchase Sessions",f"{n:,}"); c.metric("Purchase Rate",f"{r:.2f}%")
    st.markdown('<div class="section-title"><i class="bi bi-gear-wide-connected"></i> How It Works</div>',unsafe_allow_html=True)
    for box,(t,x) in zip(st.columns(4),[("01 â€” Input","Enter session information."),("02 â€” Processing","Encode and scale the data."),("03 â€” ML Model","Analyze it with the trained classifier."),("04 â€” Result","Show prediction and probability.")]):
        with box: st.markdown(f"<div class=\"card\"><div class=\"card-title\">{t}</div><div class=\"card-text\">{x}</div></div>",unsafe_allow_html=True)
    st.info("Open **Make Prediction** to test the model with a new shopping session.")

elif page=="Make Prediction":
    hero('<i class="bi bi-magic"></i> LIVE MODEL DEMO',"Make a Prediction","Enter a customer shopping session and send it through the trained ML model.")
    c1,c2,c3=st.columns(3)
    with c1:
        st.markdown('### <i class="bi bi-file-earmark-text"></i> Page Activity', unsafe_allow_html=True); administrative=st.number_input("Administrative Pages",0,100,2); administrative_duration=st.number_input("Administrative Duration",0.0,100000.0,25.0); informational=st.number_input("Informational Pages",0,100,1); informational_duration=st.number_input("Informational Duration",0.0,100000.0,20.0); product_related=st.number_input("Product Related Pages",0,500,10)
    with c2:
        st.markdown('### <i class="bi bi-person-lines-fill"></i> User Behavior', unsafe_allow_html=True); product_related_duration=st.number_input("Product Related Duration",0.0,100000.0,100.0); bounce_rates=st.number_input("Bounce Rate",0.0,1.0,0.01,0.01); exit_rates=st.number_input("Exit Rate",0.0,1.0,0.04,0.01); page_values=st.number_input("Page Value",0.0,100000.0,5.0); special_day=st.number_input("Special Day",0.0,1.0,0.0,0.1)
    with c3:
        st.markdown('### <i class="bi bi-globe2"></i> Session Information', unsafe_allow_html=True); month=st.selectbox("Month",["Feb","Mar","May","June","Jul","Aug","Sep","Oct","Nov","Dec"]); operating_systems=st.number_input("Operating System",1,20,1); browser=st.number_input("Browser",1,20,2); region=st.number_input("Region",1,20,1); traffic_type=st.number_input("Traffic Type",1,30,2)
    v1,v2=st.columns(2); visitor_type=v1.selectbox("Visitor Type",["Returning_Visitor","New_Visitor","Other"]); weekend_value=v2.selectbox("Weekend",["No","Yes"])=="Yes"
    st.write(""); predict=st.button("Predict Purchase",use_container_width=True)
    if predict:
        inp=pd.DataFrame({"Administrative":[administrative],"Administrative_Duration":[administrative_duration],"Informational":[informational],"Informational_Duration":[informational_duration],"ProductRelated":[product_related],"ProductRelated_Duration":[product_related_duration],"BounceRates":[bounce_rates],"ExitRates":[exit_rates],"PageValues":[page_values],"SpecialDay":[special_day],"Month":[month],"OperatingSystems":[operating_systems],"Browser":[browser],"Region":[region],"TrafficType":[traffic_type],"VisitorType":[visitor_type],"Weekend":[weekend_value]})
        inp=pd.get_dummies(inp,columns=["Month","VisitorType"],drop_first=True).reindex(columns=feature_columns,fill_value=0).astype(float)
        scaled=scaler.transform(inp); pred=model.predict(scaled)[0]; prob=model.predict_proba(scaled)[0][1]; pct=prob*100
        st.markdown('<div class="section-title"><i class="bi bi-megaphone"></i> Prediction Result</div>',unsafe_allow_html=True)
        cls="result-purchase" if pred==1 else "result-no"; icon="cart-check" if pred==1 else "bag-x"; title="PURCHASE" if pred==1 else "NO PURCHASE"
        st.markdown(f"<div class=\"result-card {cls}\"><div class=\"result-icon\">{icon}</div><div class=\"result-title\">{title}</div><div class=\"card-text\">Model prediction for this shopping session.</div><br><div class=\"small-muted\">Purchase Probability</div><div class=\"probability\">{pct:.2f}%</div></div>",unsafe_allow_html=True)
        st.write(""); st.markdown('### <i class="bi bi-bar-chart-line"></i> Purchase Probability', unsafe_allow_html=True); st.progress(float(prob)); st.markdown(f'<div class="info-box"><b>Model estimate:</b> {pct:.2f}% purchase probability. This is an estimate, not a guarantee.</div>',unsafe_allow_html=True)
        with st.expander('View Processed Input'): st.dataframe(inp,use_container_width=True)

elif page=="Model Performance":
    hero('<i class="bi bi-bar-chart-line"></i> EVALUATION DASHBOARD',"Model Performance","Compare the algorithms and inspect the evaluation metrics from your Colab experiment.")
    if results_df is None: st.warning("model_comparison.csv was not found. Copy it from Colab into this folder.")
    else:
        show=results_df.copy(); cols=[c for c in ["Accuracy","Precision","Recall","F1 Score","ROC-AUC","Overall Score"] if c in show.columns]
        for c in cols: show[c]=(show[c]*100).round(2)
        st.dataframe(show.style.highlight_max(subset=cols,axis=0),use_container_width=True)
        if "Overall Score" in results_df.columns:
            i=results_df["Overall Score"].idxmax(); st.info(f"Final model selected in Colab: **{results_df.loc[i,'Model']}** â€” Overall Score: **{results_df.loc[i,'Overall Score']*100:.2f}%**")
        chart=results_df.set_index("Model")[[c for c in ["Accuracy","Precision","Recall","F1 Score","ROC-AUC"] if c in results_df.columns]]
        st.markdown('### <i class="bi bi-graph-up"></i> Metric Comparison', unsafe_allow_html=True); st.bar_chart(chart)
    st.markdown('### <i class="bi bi-cpu"></i> Metric Guide', unsafe_allow_html=True)
    for box,(t,x) in zip(st.columns(5),[("Accuracy","Overall correct predictions."),("Precision","Correctness of predicted purchases."),("Recall","Actual purchases detected."),("F1 Score","Balance of precision and recall."),("ROC-AUC","Class separation across thresholds.")]):
        with box: st.markdown(f"<div class=\"card\"><div class=\"card-title\">{t}</div><div class=\"card-text\">{x}</div></div>",unsafe_allow_html=True)

else:
    hero('<i class="bi bi-book"></i> PROJECT DOCUMENTATION',"About ShopPredict AI","A machine learning system that predicts online purchase intention from visitor session behavior.")
    st.markdown('<div class="section-title"><i class="bi bi-exclamation-triangle"></i> Problem</div>',unsafe_allow_html=True); st.markdown('<div class="info-box">Online stores receive many visitor sessions, but only some result in purchases. This project learns patterns from historical sessions and predicts the Revenue target for a new session.</div>',unsafe_allow_html=True)
    st.markdown('<div class="section-title"><i class="bi bi-diagram-3"></i> Pipeline</div>',unsafe_allow_html=True); st.code("Dataset â†’ Cleaning â†’ Balance Check â†’ Encoding â†’ Train/Test Split â†’ Scaling â†’ SMOTE on Training Data â†’ Train 5 Models â†’ Compare Metrics â†’ Final Model â†’ Streamlit Demo")
    st.markdown('<div class="section-title"><i class="bi bi-cpu"></i> Algorithms</div>',unsafe_allow_html=True)
    for t,x in [("Logistic Regression","Estimates class probability."),("KNN","Uses nearby examples."),("Decision Tree","Uses decision rules."),("Random Forest","Combines many decision trees."),("Gradient Boosting","Builds trees sequentially to reduce errors.")]: st.markdown(f'<div class="card" style="margin-bottom:12px"><div class="card-title">{t}</div><div class="card-text">{x}</div></div>',unsafe_allow_html=True)
    st.info("The probability displayed by the application is a model estimate, not a guarantee of customer behavior.")

st.markdown('<div class="footer"><i class="bi bi-cart3"></i> <b>ShopPredict AI</b><br>Online Shoppers Purchasing Intention â€¢ Machine Learning Project<br><br>Python â€¢ Pandas â€¢ Scikit-learn â€¢ Streamlit</div>',unsafe_allow_html=True)

