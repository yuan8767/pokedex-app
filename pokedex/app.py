from flask import Flask, render_template

# 初始化 Flask 应用
app = Flask(__name__)

# 定义主页路由
@app.route('/')
def index():
    """
    渲染主 HTML 页面。
    """
    return render_template('index.html')

# 运行 Flask 应用
if __name__ == '__main__':
    # debug=True 可以在开发时自动重载，方便调试
    app.run(debug=True)
