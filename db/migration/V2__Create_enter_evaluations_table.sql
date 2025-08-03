-- 创建准入评价表
-- 准入评价为stage 2阶段
CREATE TABLE customer_enter_evaluations (
    project_id INT NOT NULL PRIMARY KEY COMMENT '项目ID，用于连接项目表',
    enterprise_type INT COMMENT '企业类型评分',
    paid_in_capital INT COMMENT '实缴资本评分',
    business_qualification INT COMMENT '经营资质情况评分',
    tax_situation INT COMMENT '纳税情况评分',
    financial_status INT COMMENT '财务状况评分',
    social_security_payment INT COMMENT '社保缴纳评分',
    legal_disputes INT COMMENT '法律纠纷评分',
    product_standard_compliance INT COMMENT '产品标准合规评分',
    market_inquiry INT COMMENT '市场询价评分',
    property_rights INT COMMENT '财产权利评分',
    total_score INT COMMENT '总分',
    grade CHAR(1) COMMENT '等级：A/B/C/D',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    
    -- 添加外键约束
    FOREIGN KEY (project_id) REFERENCES projects(project_id) ON DELETE CASCADE ON UPDATE CASCADE,
    
    -- 添加索引
    INDEX idx_project_id (project_id),
    INDEX idx_grade (grade),
    INDEX idx_total_score (total_score)
);
